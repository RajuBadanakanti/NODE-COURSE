import express from "express"
import { createPosts, getAllPosts, deletePostById } from "../controllers/postController.js"

const routes = express.Router()

routes.route("/").get(getAllPosts)
routes.route("/").post(createPosts)

routes.route("/:id").delete(deletePostById)

export default routes