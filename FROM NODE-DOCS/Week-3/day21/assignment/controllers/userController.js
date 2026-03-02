import e from "express";
import User from "../model/userSchema.js";

// POST USER
export const createUser = async (req, res, next) => {
    const user =  await User.create(req.body)
    return res.status(201).json({message:"User Created!", user})
}

// GET ALL USERS
export const getAllUsers = async (req, res, next) => {
    const users = await User.find()
    return res.status(200).json({message:"All users", users})
}
// GET USER BY ID
export const getUserById = async (req, res, next) => {
    const user = await User.findById(req.params.id)
    if(!user){
    return res.status(404).json({message:"User Not Found!"})
    }
    console.log(user.fullName) // Virtual
    console.log(user.isAdult()) // Instance
    await User.findByEmail("rajuluuu@gmail.com") // Statics
    return res.status(200).json({message:"Your User", user})
}

// UPDATE USER 
export const updateUser = async (req, res, next) => {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {new:true})
    if(!user){
    return res.status(404).json({message:"User Not Found!"})
    }
    return res.status(200).json({message:"User Updated!", user})
}

// DELETE USER 
export const deleteUser = async (req, res, next) => {
    const user = await User.findByIdAndDelete(req.params.id)
    if(!user){
    return res.status(404).json({message:"User Not Found!"})
    }
    return res.status(200).json({message:"User Deleted!","Deleted User": user})

}