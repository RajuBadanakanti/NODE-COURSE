import express from "express"
import {getAllUsers, getUser, createUser, updateUser, deleteUser} from '../controllers/userControllers.js'

const router = express.Router()

router.get("/", getAllUsers) // Get All users 
router.get("/:id", getUser) // Get single user
router.post("/", createUser) // Create a User
router.put("/:id", updateUser) // Update User
router.delete("/:id", deleteUser) // Delete User

export default router