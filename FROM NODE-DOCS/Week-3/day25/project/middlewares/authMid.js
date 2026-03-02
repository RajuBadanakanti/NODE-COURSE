import User from "../model/User.js";
import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/AppError.js";
import jwt from "jsonwebtoken"

export const protect = catchAsync(async (req, res, next) => {
    //token>>
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer ") ){
        token = req.headers.authorization.split(" ")[1] // importent
    }
    
    if(!token)return next(new AppError("You are not logged in!", 401))
    
    // token decoded >> 
    let decoded;
    try{
        decoded =  jwt.verify(token, process.env.JWT_SECRET)
    }catch(err){
        return next(new AppError("token expired or not valid!", 401))
    } 

    const currentUser = await User.findById(decoded.id) // importent 
    if(!currentUser)return next(new AppError("user no more log in exist!", 401))

    req.user = currentUser 
    next()
 
})

// >>>>>>>>>>>>>>>>>>>>>>> 
export const restrictTo = (...role) => {
    return (req, res, next) => {
        if(!role.includes(req.user.role)){
            return next(new AppError("You can not have a permistion to perform a action on it", 400))
        }
    }
}