import User from "../model/User.js";
import AppError from "../utils/AppError.js";
import jwt from "jsonwebtoken"


export const protect = async (req, res, next) => {
    // token >> 
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer ")){
        token = req.headers.authorization.split(" ")[1]
    }

    if(!token)return next(new AppError("User not logged in, Please login", 401))

    // decode >> 
    let decode;
    try{
        decode = jwt.verify(token, process.env.JWT_SECRET) // returns id payload
    }catch(err){
        return next(new AppError("token invalid or expired!", 401))
    }

    const currentUser = await User.findById(decode.id) // imp >> 
    if(!currentUser)return next(new AppError("User no more logged in!", 401))

    req.user = currentUser // importent 
    next()
}


export const restrictTo = (...role) => {
    return (req, res , next) => {
        if(!role.includes(req.user.role)){
            return next(new AppError("You do not have permission on this action!", 403))
        }
        next()
    }
}