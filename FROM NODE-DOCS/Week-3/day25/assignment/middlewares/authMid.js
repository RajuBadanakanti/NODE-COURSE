import User from "../model/User.js"
import catchAsync from "../utils/catchAsync.js"
import AppError from "../utils/AppError.js"
import jwt from "jsonwebtoken"

// protect mid >>
export const protect = catchAsync(async (req, res, next) => {
    // token 
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer ")){
        token = req.headers.authorization.split(" ")[1]
    }

    if(!token)return next(new AppError("user not logged!", 401))
    let decode;

    try{
        decode = jwt.verify(token, process.env.JWT_SECRET)
    }catch(err){
        return next(new AppError("token expired! or not valid!", 401))
    }

    const currentUser = await User.findById(decode.id)
    if(!currentUser)return next(new AppError("user no more login exsit!", 403))

    req.user = currentUser
    next()
})

// role based mid >> 
export const restrictTo = (...role) => {
return(req, res, next) => {
    if(!role.includes(req.user.role)){
        return next(new AppError("You do have not a permission on this action!", 409))
    }
    next()
}
} 


