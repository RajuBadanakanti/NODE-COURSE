import catchAsync from "../utils/catchAsync.js"
import AppError from "../utils/AppError.js"
import bcrypt from "bcryptjs"
import User from "../model/userSchema.js"
import jwt from "jsonwebtoken"

const singToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn:"7d"})
}


// User register >>
export const register = catchAsync(async (req, res, next) => {
        const {name, email, password} = req.body
        if(!name || !email || !password){
            return next(new AppError("All fields required!", 400))
        }

        // email checking >>
        const existEmail = await User.findOne({email}) 
        if(existEmail)return next(new AppError("Eamil already taken!", 409))

        // password validation >>
        if(password.length < 6) return next(new AppError("password must be 6 characters", 401))
        const hashedPassword = await bcrypt.hash(password, 12)

        const user = await User.create({
            name, 
            email, 
            password:hashedPassword
        })

        // JWT token 
        const token = singToken(user._id)
        res.status(201).json({
            success:true,
            token,
            message:"User register successfully",
            user
            })

})

export const login = catchAsync(async (req, res, next) => {
    const {email, password} = req.body
    if(!email || !password){
        return next( new AppError("Enter email and password!", 400))
    }

    // email validation >>
    const user = await User.findOne({email}).select("+password") // << IMPORTENT
    if(!user)return next( new AppError("Invalid Eamil!", 409))
    
    // password comparition
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch)return next(new AppError("Invalid Password!", 409))

    const token = singToken(user._id)
    res.status(200).json({
        success:true,
        token,
        message:"User Successfully Login!"
    })

})
