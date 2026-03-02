import AppError from "../utils/appError.js"

const data = [
    {
        id:1,
        name: "Sarpanch",
        age: 26,
        email: "sarpanch@gmail.com",
        password: "sarpanch@143"
    },
    {
        id:2,
        name: "Vard Member",
        age: 24,
        email: "vardMember@gmail.com",
        password: "vardMember@143"
    } 
] 

// Get All Users >> 
export const getAllUser = (req, res, next) => {
    res.json(data)
}

// GET User By Id >>
export const getUserById = (req, res, next) => {
    const userId = parseInt(req.params.id) 
    const user  = data.find(e => e.id === userId)
    if(!user){
        throw new AppError("User NotFound!", 404)
    }
    res.json({message:"Here it is!", YourUser:user})

}

// POST New User >>
export const createNewUser = (req, res, next) => {
    const {name, age, email, password} = req.body
    const newUser = {
        id: data.length + 1,
        name,
        age,
        email, 
        password
    }
    data.push(newUser)
    res.json({message:"New User Created!", newUser:newUser})

}


// Update User By Id >> 
export const updateUser = (req, res, next) => {
    const userId = parseInt(req.params.id) 
    const user = data.find(e => e.id === userId)

    if(!user){
        throw new AppError("User NotFound!", 404)
    }

    const {name, age, email, password} = req.body
        user.name = name || user.name
        user.age = age || user.age
        user.email = email || user.email 
        user.password = password || user.password

    res.json({message:"Your User Updated Successfully"})
}


// Delete User by Id >>
export const deleteUser = (req, res, next) => {
    const userId = parseInt(req.params.id)
    const delUser = data.findIndex(e => e.id === userId)
    if(delUser === -1){
        throw new AppError("User NotFound", 404)
    }
    data.splice(delUser, 1)
    res.json({message:"User Deleted!", id:userId})

}
