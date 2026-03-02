import User from "../model/User.js"
import catchAsync from "../utils/catchAsync.js"
import AppError from "../utils/AppError.js"
import jwt from "jsonwebtoken" 


const singToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET,{expiresIn:"7d"})
}

// Register >> 
export const register = catchAsync( async (req, res, next) => {
    const {name, age, email, password, role} = req.body 

    if(!name ||  !age || !email ||  !password){
        return next(new AppError("all feilds are required!", 400))
    }

    // email cheking >>
    const emailExists = await User.findOne({email})
    if(emailExists)return next(new AppError("email alreay exists", 400))

    // password checking >> 
    if(password.length < 6){
        return next(new AppError("password must be 6 characters", 400))
    }

    // create user >>
    const user = await User.create({
        name,
        age,
        email,
        password,
        role: "user"
    })

    // token >> 
    const token  = singToken(user._id)

    res.status(201).json({
        success:true,
        token,
        message:"user registered successfully!",
        user:{
            name:user.name,
            age:user.age,
            email:user.email,
            role:user.role
        }

    })


})

// Login >> 
export const login = catchAsync(async (req, res, next) => {
    const {email, password} = req.body 
    if(!email || !password){
        return next(new AppError("email or password required", 400))
    }

    //email checking >> 
    const user = await User.findOne({email}).select("+password") // imp
    if(!user)return next(new AppError("invalid email", 400))
    
    // password checking >>
    const isMatch = await user.comparePassword(password) // imp
    if(!isMatch)return next(new AppError("invalid email or password", 400))

    // token >> 
    const token = singToken(user._id)
    res.status(200).json({
        success:true,
        token,
        message:"user login successfull",
        user:{
            name:user.name,
            role:user.role
        }
    })
})


