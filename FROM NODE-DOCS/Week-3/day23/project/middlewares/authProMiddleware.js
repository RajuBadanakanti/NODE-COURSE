import User from "../model/userSchema.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js"
import jwt from "jsonwebtoken"

export const protect = catchAsync(async (req, res, next) => {

    let token;

    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer ")){
        token = req.headers.authorization.split(" ")[1]
    }

    if(!token){
        return next(new AppError("User not logged in", 401))
    }
 
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const currentUser =  await User.findById(decoded.id)

    if(!currentUser){
        return next(new AppError("User no longer exists!", 401))
    }
    
    req.user = currentUser;
    next()

})