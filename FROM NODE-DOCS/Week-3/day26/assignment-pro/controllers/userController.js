import User from "../model/User.js"
import AppError from "../utils/AppError.js"

// GET all users >>
export const getAllUsers = async (req, res, next) => {
    try{
        const users = await User.find().populate("posts") // importent 
        res.status(200).json({
            success:true,
            message:"Your all Users along with posts",
            users
        })

    }catch(err){ 
        next(err)
    }
}

// create a post >> 
export const createUser = async (req, res, next) => {
    try{
        const user = await User.create(req.body) 
        res.status(201).json({
            message:"User Created",
            user
        })
    }catch(err){
        next(err)
    }
}

// Get User By Id >> 
export const getUserByID = async (req, res, next) => {
    try{
        const user = await User.findById(req.params.id) 
        if(!user)return next(new AppError("User Not Found", 404))
        
        res.status(200).json({
            message:"User Updated!",
            user,
        })
    }catch(err){
        next(err)
    }
}


// update User by ID >>  
export const updateUserByID = async (req, res, next) => {
    try{
        const user = await User.findByIdAndUpdate(req.params.id, req.body, {new:true})
        if(!user)return next(new AppError("User Not Found!", 404))
        res.status(200).json({
            message:"User Updated!",
            "Updated User":user
        })
    }catch(err){
        next(err)
    }
}

// delete User by ID >> 
export const deleteUserByID = async (req, res, next) => {
    try{
        const user = await User.findByIdAndDelete(req.params.id) 
        if(!user)return next(new AppError("User Not Found!", 404))
        
        res.status(200).json({
            message:"User Deleted!",
            user:{
                name:user.name,
                role:user.role
            }
        })
    }catch(err){
        next(err)
    }
}

// UPLOAD USER PROFILE-IMAGES >>

export const profileUploads = async (req, res, next) => {
    try{
        if(!req.user)return next(new AppError("User Not found to uploading!", 404))
        if(!req.file)return next(new AppError("File not uploaded!", 400))
        req.user.photo = req.file.filename // importent 


// UPDATE USER SCHEMA WITH PHOTO >> 
    await req.user.save()
    res.status(201).json({
        success:true,
        message:"file uploaded",
        photo:req.file
    })

    }catch(err){
        next(err)
    }
}


