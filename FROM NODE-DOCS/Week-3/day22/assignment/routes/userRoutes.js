import express from "express";
import { getAllUsers, createUser, deleteUserById, getUserById, updateUserById } from "../controllers/userController.js";

const routes = express.Router()

routes.route("/").get(getAllUsers) // << GET ALL USERS 
routes.route("/").post(createUser) // << GET ALL USERS 

routes.route("/:id").get(getUserById) // << GET BY ID USER
routes.route("/:id").put(updateUserById)
routes.route("/:id").delete(deleteUserById) // << DELETE BY ID USER


export default routes