
import User from "../models/User.js"

// GET ALL USERS >> 
export const getAllUsers = async (req, res, next) => {
    try{
        const users = await User.find()
        if(users.length < 1){
            return res.status(404).json({message:"No Data Found, Please Create a User!"})
        }
    return res.status(200).json(users)

    } catch(err){
        next(err)
    }
}

// POST NEW USER >> 
export const createUser = async (req, res, next) => {
    try{
        const user = await User.create(req.body)
    return res.status(200).json({message:"User Created", "New User": user})
    }catch(err){
        if(err.code === 11000){
            return res.status(401).json({message:"Email Already Exist!"})
        }
        next(err)
    }
}

// GET USER BY ID >> 
export const getUserById = async (req, res, next) => {
    try{
        const user = await User.findById(req.params.id)
        if(!user){
            return res.status(404).json({message:"User Not Found"})
        }
    return res.status(200).json({message:"User By Id", user })
    } catch(err){
        next(err)
    }
}

//  PUT USER BY ID 
export const updateUserById = async (req, res, next) => {
    try{
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )
        if(!user) return res.status(404).json({message:"User Not Found", })
    return res.status(200).json({message:"User Updated!", user })
    } catch(err){
        next(err)
    }
}

// DELETE USER BY ID 
export const deleteUserById = async (req, res, next) => {
    try{
        const user = await User.findByIdAndDelete(req.params.id)
        if(!user)return res.status(404).json({message:"User Not Found!"})
    return res.status(200).json({message:"User Deleted!","Deleted User":user})
    } catch(err){
        next(err)
    }

}