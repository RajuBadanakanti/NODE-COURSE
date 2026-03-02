import express from 'express'
import { getAllUsers, getUser, createNewUser, updateUser, deleteUser } from "../controllers/userController.js"; //  << extension necessary

const router = express.Router()

router.get("/", getAllUsers) // GET - users
router.get("/:id", getUser) // GET - user by ID
router.post("/", createNewUser) // POST - add new user
router.put("/:id", updateUser) // PUT - update user
router.delete("/:id", deleteUser) // DELETE - delete user

export default router

