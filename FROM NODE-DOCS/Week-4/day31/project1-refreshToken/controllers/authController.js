import User from "../model/User.js"
import catchAsync from "../utils/catchAsync.js"
import AppError from "../utils/AppError.js"
import {signAccessToken, signRefreshToken} from "../utils/jwtTokens.js"

export const register = catchAsync(async (req, res, next) => {

    const {name, email, password} = req.body 
    if(!name || !email || !password){
        return next(new AppError("All fields are required!", 400))
    }

    // email checking >> 
    const existEmail = await User.findOne({email})
    if(existEmail)return next(new AppError("email already exist!", 400))

    // password checking >>
    if(password.length < 6)return next(new AppError("password must be 6 characters", 400))
    
    const user = await User.create({
        name,
        email,
        password // hased in userSchema.pre>> 
    })

    const accessToken =  signAccessToken(user._id)
    const refreshToken = signRefreshToken(user._id)

    user.refreshToken = refreshToken //important >> 
    await user.save({validateBeforeSave:false}) // saved in to db (schema)>>

    res.cookie("refreshToken", refreshToken, {
            httpOnly:true,
            sameSite:"strict",
            maxAge: 7 * 60 * 60 * 1000
    })

    res.status(201).json({
        message:"User registerd successfully",
        accessToken,
        refreshToken,
        user
    })

})