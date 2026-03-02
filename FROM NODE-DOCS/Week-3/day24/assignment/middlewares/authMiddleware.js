import catchAsync from "../utils/catchAsync.js"
import AppError from "../utils/AppError.js"
import jwt from "jsonwebtoken"
import User from "../model/User.js";

// Protected Middleware >> 
export const protect = catchAsync(async (req, res, next) => {
    // token accessing >> 
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer ")){
        token = req.headers.authorization.split(" ")[1] // importent 
    }
    if(!token)return next(new AppError("You are not logged in!", 401))

    // token decodeing >> 
    let decoded 
    try{
        decoded = jwt.verify(token, process.env.JWT_SECRET)
    }catch(err){
        return next(new AppError("Invalid or token expired, Please log in again", 401))
    }
    const currentUser = await User.findById(decoded.id)
    if(!currentUser)return next(new AppError("User no longer exist", 401))

    req.user = currentUser
    next()

})

// restrict Middleware >> 
export const restrictTo = (...role) => {
    return (req, res, next) => {
        if(!role.includes(req.user.role)){
            return next(new AppError("Access denied. You do not have permission.", 403));
        }
        next()
    }
} 


