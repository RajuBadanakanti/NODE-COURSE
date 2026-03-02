import {users} from '../data/usersData.js' // << entension necessary

// GET - All users
export const getAllUsers = (req, res) => {
    res.json(users)
}

// GET - single user
export const getUser  = (req, res) => {
    const userId = parseInt(req.params.id) // coverting string to int
    const user = users.find(eachUser => eachUser.id === userId) // finding user with matching ID
    if(!user){
       return res.status(404).json({message:"User NotFound"})
    }
    res.json(user)

}

// POST - create New User
export const createNewUser = (req, res) => {
    const {name, age} = req.body
    const newId = Math.max(...users.map(u => u.id)) + 1
    const newUser = {
        id: newId,
        name,
        age
    }
    users.push(newUser)
    



    res.status(201).json({message:"User Created", newUser})
}


// PUT - update User 
export const updateUser = (req, res) => {
    const userId = parseInt(req.params.id)
    const user = users.find(eachUser => eachUser.id === userId)
    if(!user){
        return res.status(404).json("User NotFoud: ", userId)
    }

    const {name, age} = req.body  // avoiding error - const {name, age} = req.body ?? {}
    user.name = name || user.name
    user.age = age || user.age

    res.json({message:"User Updated"})

}


// DELETE user by ID 
export const deleteUser = (req, res) => {
    const userId = parseInt(req.params.id) // coverting string to int  

    const deleteUserIndex = users.findIndex(eachUser => eachUser.id === userId) // if Id not match it is returns -1 

    if(deleteUserIndex === -1){
        return res.status(404).json({message:"User NotFound"})
    } 

    users.splice(deleteUserIndex, 1)
    res.json({message:"User Deleted", deleteUser})

}
