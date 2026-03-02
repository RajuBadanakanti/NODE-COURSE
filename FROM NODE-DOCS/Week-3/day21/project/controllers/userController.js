import User from "../model/userSchema.js"

// Post New User >>
export const createNewUser = async (req, res , next) => {
    try{
        const user = await User.create(req.body);
        console.log(user.fullName);      // Virtual
        console.log(user.isAdult());     // Instance

        await User.findByEmail("shiva@gmail.com"); // Static
        return res.status(200).json({messgae:"New user Created!", "New User":user})
    }catch(err){
        next(err)
    }

}

// GET All Users >>
export const getAllUsers = async (req, res, next) => {
    try{
    const usersList = await User.find()
    if(usersList.length < 1){
        return  res.status(400).json({message:"Add/Create Your Users First!",})
    }
    return res.status(200).json({message:"Your all Users","Users":usersList})

    }catch(err){
        next(err)
    }
}


// Update User BY ID >> 
export const updateUserById = async (req, res ,next) => {
    try{
        const user = await User.findByIdAndUpdate(req.params.id, req.body, {new:true})
        if(!user){
             return res.status(404).json({message:"User NotFound!", })
        }
    return res.status(200).json({message:"User Updated!", "Updated User": user})
    }catch(err){
        next(err)
    }
}

// User DELETE BY ID >>
export const deleteUser = async (req, res, next) => {
    try{
    const user = await User.findByIdAndDelete(req.params.id)
    if(!user){
        return res.status(404).json({message:"User NotFound", user})
    }
    return res.status(200).json({message:"Your User Deleted!","deleted User": user})
    }catch(err){
        next(err)
    }
}