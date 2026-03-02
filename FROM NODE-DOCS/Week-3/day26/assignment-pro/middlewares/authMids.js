import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/AppError.js";
import jwt from "jsonwebtoken"
import User from "../model/User.js";

// PROTECT >>
export const protect = catchAsync(async (req, res, next) => {
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer ")){
        token = req.headers.authorization.split(" ")[1] 
    }
    if(!token)return next(new AppError("You are not autenticated!, Please log in to continue", 401)) 

    // token decodeing >> 
    let decode
    try{
        decode = jwt.verify(token, process.env.JWT_SECRET)
    }catch(err){
        return next(new AppError("token invalid or expired!"))
    }

    // user >> 
    const currentUser = await User.findById(decode.id) // importent 
    if(!currentUser)return next(new AppError("you are no more login", 401))

    req.user = currentUser // imp >> 
    next()


})

// ADMIN CHECK MIDDLEWARE >> 
export const restrictTo = (...role) => {
    return (req, res, next) => {
        if(!role.includes(req.user.role)){
            return next(new AppError("You do not have a permission on this action", 403))
        }
     next()
    }
}