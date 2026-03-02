import {users} from '../data/users.js'  // import users data from data/user.js
import AppError from '../utils/appError.js'

// GET ALL
export const getAllUsers =  (req, res) => {
    res.json({success:true, data: users})
}

// GET single user
export const getUser = (req, res) => {
    const userId = parseInt(req.params.id) // :id
    const user = users.find(eachUser => eachUser.id === userId) // get from maching id user
    if(!user){ // if user not found 
        throw new AppError("User not found", 404);
    }

    res.json({success:true, data:user})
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
    res.status(201).json({success:true, message:"New User Created", data:newUser })
}

// Update User
export const updateUser = (req, res) => {

    const paramsId  = parseInt(req.params.id)
    const user = users.find(eachUser => eachUser.id === paramsId)

    if(!user){
       throw new AppError("User Not Updated", 404)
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
       throw new AppError("User Not Found", 404)
    } 

    const deletedUser = users[userIndex];  // store deleted user for response
    users.splice(userIndex, 1);  // remove user from array

    res.json({success:true, message:"User Removed", deletedUser}) // Deleted User

}