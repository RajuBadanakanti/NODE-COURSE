import express from "express"
import { createPosts, deleteUserPost, getAllPosts } from "../controllers/postControllers.js"
const routes  = express.Router()

routes.route("/").get(getAllPosts)
routes.route("/").post(createPosts)

routes.route("/:id").delete(deleteUserPost)

export default routes