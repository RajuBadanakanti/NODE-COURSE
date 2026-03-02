import {users} from '../data/users.js'  // import users data from data/user.js

// GET ALL
export const getAllUsers = (req, res) => {
    res.json(users)
}

// GET single user
export const getUser = (req, res) => {
    const userId = parseInt(req.params.id) // :id
    const user = users.find(eachUser => eachUser.id === userId) // get from maching id user
    if(!user){ // if user not found 
       return res.status(404).json({message:"User NotFound"})
    }

    res.json(user)
}

// CREATE user
export const createUser = (req, res) => {
    const {name, age} = req.body  // add data through the postman body >>
    const newUser = {
        id: users.length + 1,
        name, 
        age,
    }

    users.push(newUser) // push into data
    res.status(201).json({message:"User Added", newUser})
}

// Update User
export const updateUser = (req, res) => {

    const paramsId  = parseInt(req.params.id)
    const user = users.find(eachUser => eachUser.id === paramsId)

    if(!user){
       return res.status(404).json({message:"User NotFound"})
    }

    const {name, age} =  req.body
    user.name = name || user.name;
    user.age = age || user.age;

    res.json({message:"User Updated"})

}

// Update User 
export const deleteUser = (req, res) => {

    const userId = parseInt(req.params.id)
    const userIndex = users.findIndex(eachUser => eachUser.id === userId)
    
    if(userIndex === -1){ // if user not matched it is returns -1
        return res.status(404).json({message:"User Could not Find"})
    } 

    const deletedUser = users[userIndex];  // store deleted user for response
    users.splice(userIndex, 1);  // remove user from array

    res.json({message:"User Removed", deletedUser}) // Deleted User

}