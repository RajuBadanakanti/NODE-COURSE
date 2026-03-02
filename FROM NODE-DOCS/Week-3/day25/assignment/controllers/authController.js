import User from "../model/User.js"
import catchAsync from "../utils/catchAsync.js"
import AppError from "../utils/AppError.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const signToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn:"7d"})
}

// register >> 
export const register = catchAsync(async (req, res, next) => {
    const {name, email, password, role} = req.body 
    if(!name || !email || !password){
        return next(new AppError("All fields are required!"), 400)
    }

    // email checking >> 
    const emailExist = await User.findOne({email})
    if(emailExist)return next(new AppError("email already exist", 400))

    // password checking >> 
    if(password.length < 6)return next(new AppError("password must be 6 characters", 400))
    const hashedPassword = await bcrypt.hash(password, 12) 

    const user = await User.create({
        name,
        email,
        password:hashedPassword,
        role:role || "user"
    })

    // token >>
    const token = signToken(user._id)
    res.status(201).json({
        success:true,
        message:"User registerd successfully!",
        token,
        user:{
            name : user.name,
            email: user.email,
            role: user.role
        }
    })


})

// login >> 
export const login  =catchAsync(async (req, res, next) => {
    const {email, password} = req.body 
    if(!email || !password){
        return new AppError("email and password required!", 400)
    }
    // email checking >> 
    const user = await User.findOne({email}).select("+password") // imaportent >>
    if(!user)return next(new AppError("Invalid email!", 401))
    
    // password checking >> 
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch)return next(new AppError("Invalid password!", 401))

    // token >>
    const token = signToken(user._id)

    res.status(200).json({
        success:true,
        message:"User Login successfully",
        token,
        user:{
            name:user.name,
            role:user.role
        }
        
    })

})