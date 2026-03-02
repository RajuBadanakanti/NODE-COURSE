import User from "../model/User.js";

// get All Users >>
export const getAllUsers = async (req, res, next) => {
    const usersList = await User.find()
    if(usersList.length === 0){
        return res.status(404).json({message: "Please Add Some Data (users)!"})
    }
    return res.json({message:"All users", usersList})
}


// Post New Users >>
export const createUsers = async (req, res, next) => {
    try{
        const user = await User.create(req.body)
        return res.status(201).json({message:"User Created!", user})
    } catch(err){ 
        next(err)
    }
}

// GET User By ID >>
export const getUserById = async (req, res, next) => {
    try{
    const user = await User.findById(req.params.id)
    if(!user){
        return res.status(404).json({message:"User Not Found"})
    }

    return res.status(200).json({message:"User By ID",user})
    } 
    catch(err){
        next(err.message)
    } 

}

// Update Users >>
export const updateUser = async (req, res, next) => {
    try{
    const user = await User.findByIdAndUpdate(
        req.params.id, 
        req.body,
        {new:true}
     )
     if(!user){
        return  res.status(404).json({message:"User Not Found"})

     }
    return res.status(200).json({message:"User Updated", user})
    } catch(err){
       next(err.message)
 
    }
}

// DELETE User By Id
export const deleteUserById = async (req, res, next) => {
    try{
    const user = await User.findByIdAndDelete(req.params.id, req.body)
    if(!user){
        return res.status(404).json({message:"User Not Found"})
    }
    return res.status(200).json({message:"User Deleted By Id", deleted: user})
    } catch(err){
        next(err)
    }
    

}