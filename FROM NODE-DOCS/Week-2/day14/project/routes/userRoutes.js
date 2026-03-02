import express from "express"
import {getAllUsers, getUser, createUser, updateUser, deleteUser} from '../controllers/userControllers.js'
import {catchAsync} from "../utils/catchAsync.js"

const router = express.Router()

// Async/await add to all contoller functions >> 
router.get("/", catchAsync(getAllUsers)) // Get All users 
router.get("/:id", catchAsync(getUser)) // Get single user
router.post("/", catchAsync(createUser)) // Create a User
router.put("/:id", catchAsync(updateUser)) // Update User
router.delete("/:id", catchAsync(deleteUser)) // Delete User
    

export default router