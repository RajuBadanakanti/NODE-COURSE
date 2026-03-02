import User from "../model/User.js";
import AppError from "../utils/AppError.js";

// GET ALL USERS >>
export const getAllUsers = async (req, res, next) => {
    try{
        const users = await User.find()
        res.status(200).json({
            message:"Your All Users!",
            users
        })

    }catch(err){
        next(err)
    }
}

// DELETE USER BY ID >>
export const deleteUserById = async (req, res, next) => {
    try{
        const user = await User.findByIdAndDelete(req.params.id)
        if(!user)return next(new AppError("User Not Found", ))
        res.status(200).json({
            message:"User Deleted!",
            user
        })
    }catch(err){
        next(err)
    }
}