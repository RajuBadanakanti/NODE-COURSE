import User from "../model/userSchema.js";
import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/AppError.js";
import jwt from "jsonwebtoken"

export const protect = catchAsync( async (req, res, next) => {
    // token access >>
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer ")){
        token = req.headers.authorization.split(" ")[1] // importent >>
    }

    if(!token)return next(new AppError("You are not logged in!, Please login!", 401))
    
    // token decodeing >>
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const currentUser = await User.findById(decoded.id) // importent >>
    if(!currentUser)return next(new AppError("User are no longer exist!", 401))
    
    req.user = currentUser // >>
    next() //>>

})

// access >>
export const restricTo = (...role) => {
    return (req, res, next) => {
        if(!role.includes(req.user.role)){
            return next(new AppError("You do not have a permisstion to access", 403))
        }
        next()
    }
}