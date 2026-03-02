import User from "../model/userSchema.js";

// Get All Registered Users >>
export const getAllRegUsers = async (req, res , next) => {
    try{
    const users = await User.find().select("-password")
    return res.status(200).json({message:"User List", users})
    }catch(err){
        next(err)
    }
}

// Delete Registered User >>
export const deleteRegUser = async (req, res, next) => {
    try{
    const user = await User.findByIdAndDelete(req.params.id)
    if(!user)return res.status(404).json({message:"User Not Found"})
    return res.status(200).json({message:"User Deleted!","Deleted User": user})
    }catch(err){
        next(err)
    }
}


