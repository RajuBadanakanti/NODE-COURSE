import express from "express"
import {getPosts, createPost, deletePost } from "../controllers/postController.js"

const routes = express.Router()
routes.route("/:userId/posts").get(getPosts) // GET ALL POSTS >> IMP
routes.route("/:userId/posts").post(createPost) // CREATE A POSTS >> IMP
routes.route("/:userId/posts/:id").delete(deletePost) // DELETE A POST  >> IMP


export default routes 