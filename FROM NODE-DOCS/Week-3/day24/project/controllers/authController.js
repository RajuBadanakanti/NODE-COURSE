import User from "../model/userSchema.js"
import catchAsync from "../utils/catchAsync.js"
import AppError from "../utils/AppError.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const signToken = (id) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
  }

  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

export const register = catchAsync(async (req, res, next) => {
    const {name, email, password, role} = req.body 
    if(!name || !email || !password){
        return next(new AppError("All fields are required!", 400))
    }

    // email checking >>
    const emailExists = await User.findOne({email})
    if(emailExists)return next(new AppError("Email already exists", 401))
    
    // password checking >>
    if(password.length < 6) return next(new AppError("Password must be 6 characters", 401))
    const hashedPassword = await bcrypt.hash(password, 12)

    const user = await User.create({
        name,
        email,
        password:hashedPassword,
        role:role || "user", // role is not secure now (just practice)
    })

    // jwt token >> 
    const token = signToken(user._id)

    // response send 
    res.status(201).json({
        success:true,
        token,
        role:user.role,
        message:"User Registered Successfully",
    })

})

// USER LOGIN >>
export const login = catchAsync(async(req, res, next) => {
    const {email, password} = req.body
    if(!email || !password){
        return next(new AppError("email and password required!", 401))
    }

    // email checking >>
    const user = await User.findOne({email}).select("+password") // importent
    if(!user)return next(new AppError("Invalid Email!", 401))
    
    // password comparition >>
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch)return next(new AppError("Invalid Password!", 401))
    
    // token >>
    const token = signToken(user._id)
    res.status(200).json({ 
        success:true,
        token,
        message:"User Successfully Login",
    })

})



// ------------------------------------------------------------
// All users >>
export const getAllRegUsers = async (req, res, next) => {
    const users = await User.find()
    res.status(200).json({
        users:users
    })
}

export const deleteAllUsers = async (req, res, next) => {
    try{
        await User.deleteMany({}) // IMPORTENT
        res.status(200).json({
            message:"All Users Deleted!"
        })
    }catch(err){
        next(err)
    }
}