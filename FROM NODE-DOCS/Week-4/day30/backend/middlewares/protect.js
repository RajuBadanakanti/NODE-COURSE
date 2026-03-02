import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js";
import User from "../model/User.js";

// protect routes >>
export const protect = catchAsync(async(req, res, next) => {
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer ")){
        token = req.headers.authorization.split(" ")[1]
    }

    if(!token)return next(new AppError("user not logged!", 401))

    // decode token >> 
    let decode;
    try{
        decode = jwt.verify(token, process.env.JWT_SECRET)// returns payload:id,exp
    }catch(err){
        return next(new AppError("token invalid or expired!", 401))
    }

    const currentUser = await User.findById(decode.id)
    if(!currentUser)return next(new AppError("user no more logged in", 401))
    req.user = currentUser // imp 
    next()
})

// admin and user >> 
export const restrictTo = (...role) => {
    return(req, res, next) => {
        if(!role.includes(req.user.role)){
            return next(new AppError("You do not have a permission to perform on this action", 403))
        }
    next()
    }
}

