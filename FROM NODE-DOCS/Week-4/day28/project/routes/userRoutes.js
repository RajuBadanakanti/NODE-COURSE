import express from "express"
import { getAllUsers,createUser, deleteUserById } from "../controllers/userController.js"

const routes = express.Router()


routes.route("/").get(getAllUsers)
routes.route("/").post(createUser)
routes.route("/:id").delete(deleteUserById)

export default routes