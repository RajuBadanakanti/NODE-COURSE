import User from "../model/User.js"
import catchAsync from "../utils/catchAsync.js"
import AppError from "../utils/AppError.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const singToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn:"7d"})
}

// register >> 
export const register = catchAsync(async (req, res, next) => {
    const {name, email, password} = req.body
    if(!name || !email || !password){
        return next(new AppError("All fields required!", 400))
    }

    // email checking >> 
    const emailExist = await User.findOne({email})
    if(emailExist)return next(new AppError("Email already exists!", 400))

    // password hashing >> 
    if(password.length < 6)return next(new AppError("password must be 6 characters!", 400))
    const hashedPassword = await bcrypt.hash(password, 12)
    const user = await User.create({
        name,
        email,
        password:hashedPassword,
        role: "user"
    })
 
    // token access >> 
    const token = singToken(user._id)
    res.status(201).json({
        success:true,
        token,
        user:user.name,
        role:user.role,
        message:"User Successfully Registerd",
    })
})

// login >> 
export const login = catchAsync(async (req, res, next) => {
    const {email, password} = req.body
    if(!email || !password){
        return next(new AppError("Email and Password required!", 400))
    }

    // email checking >> 
    const user = await User.findOne({email}).select("+password")
    if(!user)return next(new AppError("Invalid Email!", 401))

    // password checking >> 
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch)return next(new AppError("Invalid Password!", 401))

    // token >> 
    const token = singToken(user._id)
    res.status(200).json({
        success:true,
        token,
        message:"User Successfully login",
        user:user.name,
        role:user.role
    })

})

