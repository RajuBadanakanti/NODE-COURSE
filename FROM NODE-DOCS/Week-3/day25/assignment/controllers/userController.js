import User from "../model/User.js";
import AppError from "../utils/AppError.js";
import path from "path"
import fs from "fs"

export const getAllUsers = async (req, res, next) => {
    try{
        const users = await User.find()
        res.status(200).json({
            message:"All Users",
            users
        })
    }catch(err){
        next(err)
    }
}


// USER PROFILE UPLOADS >> importent 
export const uploadImage = async(req, res, next) => {
    try{
        const newFile = req.file 
        if(!newFile)return next(new AppError("Please upload your file!", 400))
        
        // oldPhoto >> 
        const oldPhoto = req.user.photo 
        
        // add a new photo >> 
        req.user.photo = `uploads/${newFile.filename}`
        await req.user.save()

        // delete if photo exist and not default >> 
        if(oldPhoto && oldPhoto !== "uploads/default.jpg"){
            const oldImagePath = path.join(process.cwd(), oldPhoto) // combine cwd and old photo path
            if(fs.existsSync(oldImagePath)){
                fs.unlink(oldImagePath, (err) => {
                    console.error(`Profile image not deleted!`)
                })
            }
        }

        res.status(200).json({
            success:true,
            message:"file uploaded successfully",
            file:newFile
        })

    }catch(err){
        next(err)
    }

}
 
// DELETE USER BY ID >>
export const deleteUserById = async(req, res, next) => {
    try{
        const user = await User.findByIdAndDelete(req.params.id)
        if(!user)return next(new AppError("User Not found", 404))
        res.status(200).json({
            message:"user deleted!",
            user:user.name
        })
    }catch(err){
        next(err)
    }
}