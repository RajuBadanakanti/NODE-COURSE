
import User from "../model/userSchema.js"
import AppError from "../utils/AppError.js"
import catchAsync from "../utils/catchAsync.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const signToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn:"7d"})
}

// USER REGISTER >> 
export const register =  catchAsync(async (req, res, next) => {
    const {name, email, password} = req.body
    if(!name || !email || !password){
        return next( new AppError("All field are required", 400))
    }

    // email checking 
    const existEmail = await User.findOne({email})
    if(existEmail)return next(new AppError("Email already exist!", 409))

    // password validation 
    if(password.length < 6)return next(new AppError("password must be 6 characters", 409))
    const hashedPassword = await bcrypt.hash(password, 12)

    // create user
    const user = await User.create({
        name,
        email,
        password:hashedPassword
    })

    // token
    const token = signToken(user._id)

    // response 
    res.status(201).json({
        success:true,
        token,
        message:"User registerd successfully!",
    })

})

// USER LOGIN >> 
export const login = catchAsync(async (req, res, next) => {
    const {email, password} = req.body 
    if(!email || !password){
        return next(new AppError("Enter email and password!", 400))
    }

    // email checking >> 
    const user =  await User.findOne({email}).select("+password")
    if(!user)return next(new AppError("Invalid Eamil!", 401))
    
    // password comparing >>
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch)return next(new AppError("Invalid Password!", 401))

    // token >>
    const token = signToken(user._id)
    res.status(200).json({
        success:true,
        token,
        message:"User successfully login."
    })
})




