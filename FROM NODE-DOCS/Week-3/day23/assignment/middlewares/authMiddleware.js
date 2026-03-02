import User from "../model/userSchema.js";
import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/AppError.js";
import jwt from "jsonwebtoken"


// PROTECTED >>
const protect = catchAsync(async(req, res, next ) =>{
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer ")){
       token = req.headers.authorization.split(" ")[1]
    }

    if(!token)return next(new AppError("Your are not logged", 401))
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET) // returns payload, id, exp
    const currentUser = await User.findById(decoded.id) 
    if(!currentUser)return next(new AppError("User no longer exist!", 401))
    
    req.user = currentUser
    next()

})

export default protect