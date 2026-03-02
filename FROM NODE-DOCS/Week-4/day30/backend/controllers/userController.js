import mongoose from "mongoose"
import User from "../model/User.js"
import AppError from "../utils/AppError.js"
import fs from "fs"
import path from "path"

// GET ALL USERS >> 
export const getAllUsers = async (req, res, next) => {
    try{
        // pagination >>
        const page = Math.max(Number(req.query.page) || 1, 1)
        const limit =  Math.max(Number(req.query.limit) || 10, 1)
        const skip = (page - 1) * limit

        // filtering >>
        const allowedQueryObjFields = ["name", "age", "email", "role"] // important

        /* const array = [1, 2, 3] 
        array.reduce((accumletor, currentValue) => {
            return accumletor + currentValue
        }, initialValue) */

        const queryObj = allowedQueryObjFields.reduce((obj, field) => {
            // checking from qurey in url >>
            if(req.query[field]){
                obj[field] = req.query[field]
                // key = value pairing >>
            }  
        return obj 
        }, {})

        // sorting >>
        const allowedSortFeilds = ["createdAt", "name", "age",]
        const sortBy = allowedSortFeilds.includes(req.query.sort) ? req.query.sort : "createdAt"

        // ---------------------------------------------------
        // for user+posts >> populate({path:"posts", select:"title content"})
        const users = await User.find(queryObj).select("name age role") 
        .skip(skip)
        .limit(limit)
        .sort(sortBy)
        .lean()

        // ---------------------------
        res.status(200).json({
            success:true,
            message:"All users",
            users
        })
    }catch(err){
        next(err) 
    }
}

// GET USER BY ID >> 
export const getUserById = async (req, res, next) => {
    try{
        const {id} = req.params // important

        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(new AppError("Invalid User Id!", 400))
        }

        const user = await User.findById(id).select("name age email role") 
        .populate({path:"posts", select:"-__v"}).lean()

        if(!user)return next(new AppError("User not found", 404))

        res.status(200).json({
            success:true,
            message:"User By Id",
            user

        })

    }catch(err){
        next(err)
    }
}

// UPDATE USER BY ID (ONLY "ADMIN" USERS CAN BE DO THIS) >>
export const updateUserById = async (req, res, next) => {
    try{
        const {id} = req.params  // important >>

        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(new AppError("Invalid User Id!", 400))
        }

        const updateQueryFields =  ["name", "age", "email", "role"]

        const updateDetails = updateQueryFields.reduce((obj, field) => {
                if(req.body[field]){
                    obj[field] = req.body[field]
                }
            return obj
        }, {})

        // imp object runValidators
        const user = await User.findByIdAndUpdate(id, {$set:updateDetails}, {new:true, runValidators:true})
        if(!user)return next(new AppError("User not found!", 404))

        res.status(200).json({
            success:true,
            message:"user updated!",
            user
        })

    }catch(err){
        next(err)
    } 
}

// DELETE USER BY ID (ONLY "ADMIN" USERS CAN BE DO THIS) >>
export const deleteUserById = async (req, res, next) => {
    try{ 
        const {id} = req.params  // importent
        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(new AppError("Invalid User Id!", 400))
        }
        const user = await User.findByIdAndDelete(req.params.id)
        if(!user)return next(new AppError("User not found!", 404))
        res.status(200).json({
            success:true,
            message:"User deleted!",
            user
        })
    }catch(err){
        next(err)
    }
}




//  >>>> upload-profiles >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> 
 export const uploadUserProfile = async (req, res, next) => {
    try{
            if(!req.file){
                return next(new AppError("Please upload your file!", 400))
            }
            const oldPhoto = req.user.photo

            req.user.photo = req.file.filename // important >> \

            // file existing check and oldpath to newpath replacement >> 
            if(oldPhoto && oldPhoto !== "default.jpg"){
                const oldPath = path.join(process.cwd(), "uploads", oldPhoto)
                if(fs.existsSync(oldPath)){
                    fs.unlinkSync(oldPath)
                }
            }

            await req.user.save()

            res.status(200).json({
                message:"Profile uploaded",
                photo:req.user.photo
            })
    }catch(err){
        next(err)
    }
 }