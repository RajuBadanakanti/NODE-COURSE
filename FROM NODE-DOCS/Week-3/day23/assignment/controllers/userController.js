import User from "../model/userSchema.js"

export const getUserProfile = async (req, res, next) => {
    const users = await User.find()
    res.status(200).json({
        success:true,
        message:"User Details",
        user:req.user
    })
}