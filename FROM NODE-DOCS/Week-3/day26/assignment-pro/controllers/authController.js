import catchAsync from "../utils/catchAsync.js"
import AppError from "../utils/AppError.js"
import User from "../model/User.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"

const signToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn:"7d"})
}

// USER REGISTER >>
export const register = catchAsync(async (req, res, next) => {
    const {name, age, email, password} = req.body 
    if(!name || !age || !email || !password){
        return next(new AppError("All field are required!", 400))
    } 

    // checking email >> 
    const existEmail = await User.findOne({email})
    if(existEmail)return next(new AppError("email already exist!", 400))

    // password checking >> 
    if(password.length < 6)return next(new AppError("password must be 6 characters", 400))
    const hashedPassword = await bcrypt.hash(password, 12)

    const user = await User.create({ 
            name,
            age,
            email,
            password:hashedPassword,
            role:"user" 
    })

    // token >>
    const token = signToken(user._id)
    res.status(201).json({
        success:true,
        message:"User Registered Successfully",
        token, // importent >> 
        user
    })

})


// USER LOGIN >> 
export const login  = catchAsync(async (req, res, next) => {
    const {email, password} = req.body 
    if(!email || !password){
        return next(new AppError("email or password invalid!", 400))
    }

    // email checking >> 
    const user = await User.findOne({email}).select("+password") // Importent >>
    if(!user)return next(new AppError("Invalid email", 400))

    // password checking >>
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch)return next(new AppError("Invalid password", 400))

    // token >> 
    const token = signToken(user._id)
    res.status(200).json({
        message:"User successfully login",
        token,
        user:{
            name:user.name,
            email:user.email,
            role:user.role
        }
    })


}) 


 

