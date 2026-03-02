import {users} from '../data/users.js'
import AppError from '../utils/AppError.js'


// With Dealy of 100ms
const delay = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(users)
        },100)
    })
}

// get all users 
export const getAllUsers = async (req, res) => {
    const usersList = await delay()
    res.json(usersList)
}

// get user by ID 
export const getUser = async (req, res, next) => {
    const userId = parseInt(req.params.id)
    const user =  users.find(e => e.id === userId)
    if(!user){
        throw new AppError("User NotFound Buddy!", 404)
    }
    res.json({message:"Your User", user})

}


// post a user >>
export const createNewUser = async (req, res) => {
    await delay()
    const {name, age} = req.body
    const newUser = {
        id: parseInt(users.length+1),
        name,
        age
    }

    users.push(newUser)
    res.status(200).json({message:"New User Created", newUser})

}

// Update User (put)
export const updateUser = async (req, res) => {
    const userId = parseInt(req.params.id)
    const user = users.find(e => e.id === userId)
    if(!user){
        throw new AppError("User Not Found", 404)
    }
     const {name, age} = req.body
        user.name = name || user.name
        user.age = age || user.age 
        res.json({message:"Used Updated!", user})

}


// delete User 
export const deleteUser = async (req, res) => {
    const userId = parseInt(req.params.id)
    const delUserIndex = users.findIndex(e => e.id === userId) // if ? true return index : false return -1 
    if(delUserIndex === -1){
        throw new AppError("Delete Failed! User Not Found", 404)
    }

    users.splice(delUserIndex, 1)
    res.json({message:"User Deleted", delUserIndex})

}