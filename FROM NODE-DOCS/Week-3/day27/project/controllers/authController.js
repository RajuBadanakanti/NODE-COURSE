import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/AppError.js"
import User from "../model/User.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs";


const signToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn:"7d"})
}


export const register = catchAsync(async (req, res, next) => {
    const {name, email, password, role} = req.body 
    if(!name || !email || !password){
        return next(new AppError("All feilds are required!", 400))
    }

    // email cheking >> 
    const existEamil = await User.findOne({email})
    if(existEamil)return next(new AppError("email already exist!", 400))
    
    // password checking >> 
    if(password.length < 6)return next(new AppError("password must be 6 characters", 400))
    const user = await User.create({
        name, 
        email,
        role: role || "user",
        password // password hasing at userSchema.pre("save", ...)
    })

    // token >> 
    const token = signToken(user._id)
    res.status(201).json({
        success:true,
        token,
        message:"User Registered successfully",
        user:{
            name: user.name,
            email: user.email,
            role: user.role
        }
    })


})


export const login  = catchAsync(async (req, res, next) => {
    const {email, password} = req.body 
    if(!email || !password){
        return next(new AppError("invalid email or password!", 400))
    }

    // email checking >> 
    const user = await User.findOne({email}).select("+password") // importent >>
    if(!user)return next(new AppError("invalid email!", 400))

    // password checking >> 
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch)return next(new AppError("invalid password!", 400))
    
    // token >> 
    const token = signToken(user._id)
    res.status(200).json({
        success:true,
        message:"User login successfully",
        token, 
        user:{
            name:user.name,
            email:user.email,
            role:user.role,
        },
    })

})