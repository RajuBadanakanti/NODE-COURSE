import express from "express"
import { createUser, deleteUserById, getAllUsers, getUserById, updateUserById } from "../controllers/userControllers.js"
import {userValidate} from "../middleware/validate.js"

const routes  =  express.Router()

routes.route("/").get(getAllUsers)
routes.route("/").post(userValidate, createUser) // applyed Validate

routes.route("/:id").get(getUserById)
routes.route("/:id").put(userValidate, updateUserById) // applyed Validate
routes.route("/:id").delete(deleteUserById)

export default routes