import {users} from '../data/usersData.js'

// GET ALL USERS >>
export const getAllUsers = (req, res) => {
    res.json({success:true, users:users})
}

// GET SINGLE USERS >>
export const getUser = (req, res) => {
    const userId = parseInt(req.params.id)
    const userData = users.find(eachUser => eachUser.id === userId)
    if(!userData){
        return res.status(404).json({success:false, message:"User Not Found"})
    } 
    res.json({success:true, user:userData})
}

// CREATE A POST >> 
export const createUser = (req, res) => {
    const {name, age } = req.body
    const newId = users.length ? Math.max(...users.map(each => each.id))+1 : 1
    const newUser = {
        id:newId,
        name,
        age
    }
    users.push(newUser)
    res.json({success:true, newUser})

}

// Update User
export const updateUser = (req, res) => {
    const userId = parseInt(req.params.id)
    const user = users.find(eachUser => eachUser.id === userId)
    if(!user){
        return res.status(404).json({success: false,  message:"Update Failed! User NotFound"})
    }
    const {name, age} =  req.body

    user.name = name || user.name
    user.age = age || user.age
    res.json({success:true, message:"User Updated", user})
}


export const deleteUser = (req, res) => {
// delete User 
    const userId = parseInt(req.params.id)
    const userIndex = users.findIndex(eachUser => eachUser.id === userId)
    if(userIndex === -1){
        return res.status(404).json({success:false, message:"User NotFound"})
    }
    const deletedUser = users.find(e => e.id === userId)
    users.splice(userIndex, 1)
    res.send({success:true, message:"User Deleted!", deletedUser})

}