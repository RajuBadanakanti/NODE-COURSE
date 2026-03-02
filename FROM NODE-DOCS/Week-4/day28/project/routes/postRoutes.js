import express from "express"
import { createUserPost, deleteUserPost, getAllUserPosts } from "../controllers/postController.js"


const routes = express.Router()
routes.route("/post/:userId").get(getAllUserPosts)
routes.route("/post/:userId").post(createUserPost)
routes.route("/post/:userId/:id").delete(deleteUserPost)


export default routes