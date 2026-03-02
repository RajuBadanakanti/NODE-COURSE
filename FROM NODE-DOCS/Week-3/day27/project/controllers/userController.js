import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/AppError.js"
import User from "../model/User.js";

export const getAllUsers = catchAsync(async (req, res, next) => {
    const users = await User.find()
    res.status(200).json({
        success:true,
        message:"Registed users",
        users,
    })
})

export const deleteUserById = async (req, res, next) => {
    try{
        const user = await User.findByIdAndDelete(req.params.id)
        if(!user)return next(new AppError("User Not Found!", 404))

    return res.status(200).json({
                success:true,
                message:"User Deleted!",
                user:{
                    name: user.name, 
                    role: user.role
                }
            }) 
    
    }catch(err){
        next(err)
    }

}

