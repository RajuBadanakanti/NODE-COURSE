import express from "express"
import { getAllUsers, createUsers, deleteUser, getUserAndPosts } from "../controllers/userControllers.js"

const routes = express.Router()

routes.route("/").get(getAllUsers)
routes.route("/").post(createUsers)


routes.route("/:id").get(getUserAndPosts)
routes.route("/:id").delete(deleteUser)



export default routes
