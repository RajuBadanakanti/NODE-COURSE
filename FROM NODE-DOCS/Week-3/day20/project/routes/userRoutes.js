import express from "express"
import { getAllUsers, createUsers, updateUser, getUserById, deleteUserById  } from "../controllers/userControllers.js"

const routes = express.Router()

routes.route("/").get(getAllUsers)
routes.route("/").post(createUsers)

routes.route("/:id").get(getUserById)
routes.route("/:id").put(updateUser) 
routes.route("/:id").delete(deleteUserById)

export default routes