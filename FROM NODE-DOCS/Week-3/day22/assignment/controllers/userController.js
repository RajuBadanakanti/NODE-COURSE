import User from "../model/userSchema.js"

// GET ALL USERS  >>
export const getAllUsers = async (req, res, next) => {
    try{
        const users = await User.find()
        res.status(200).json({message:"Users List", users})
    }catch(err){
        next(err)
    }
}

// POST USER >>
export const createUser = async (req, res, next) => {
    try{
        const user =  await User.create(req.body)
        return res.status(201).json({message:"User Created!", "New User":user})
    }catch(err){
        next(err)
    }
}

// GET USER BY ID >>
export const getUserById = async (req, res, next) => {
    try{
        const user = await User.findById(req.params.id).populate("posts")
        if(!user)return res.status(404).json({message:"User NotFound"})
    return res.status(200).json({message:"User By Id", user})
    }catch(err){
      next(err)
    }
} 

// UPDATE USER BY ID >>
export const updateUserById = async (req, res, next) => {
    try{
        const user = await User.findByIdAndUpdate(req.params.id, req.body, {new:true})
        if(!user)return res.status(404).json({message:"User NotFound"})
    return res.status(200).json({message:"User Updated!", user})
    }catch(err){
        next(err)
    }
}

// DELETE USER BY ID >> 
export const deleteUserById = async (req, res, next) => {
    try{
        const user = await User.findByIdAndDelete(req.params.id)
        if(!user){
            return res.status(404).json({message:"User NotFound!"})
        }
    return res.status(200).json({message:"User Deleted", "Deleted User": user})
    }catch(err){
        next(err)
    }
}