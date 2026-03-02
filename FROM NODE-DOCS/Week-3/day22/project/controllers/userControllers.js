
import User from "../model/userSchema.js"

export const getAllUsers = async (req, res, next) => {
    try{
        const users = await User.find()
        return res.status(200).json({message:"Your All Users", users})
    }catch(err){
        next(err)
    }
}

export const createUsers = async (req, res, next) => {
    try{
        const user = await User.create(req.body)
        return res.status(200).json({message:"User Created!", user})
    }catch(err){
        next(err)
    }
}


export const deleteUser = async (req, res, next) => {
    try{
        const user = await User.findByIdAndDelete(req.params.id)
        if(!user)return res.status(404).json({message:"User NotFound!"})
        return res.status(200).json({message:"User Deleted!", user})
    }catch(err){
        next(err)
    }
}

// GET USER BY ID ALONG WITH POSTS >> 
export const getUserAndPosts = async (req, res, next) => {
    try{
        const user = await User.findById(req.params.id).populate("Posts")
        if(!user){
            return res.status(404).json({message:"User NotFound!"})
        }
    return res.status(200).json({message:"Your User And Posts!", user})

    }catch(err){
        next(err)
    }

}