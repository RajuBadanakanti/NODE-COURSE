import express from "express"
import { protect } from "../middlewares/protect.js"
import {getUserPosts, createUserPost, deleteUserPost, updateUserPost, getUserPostById} from "../controllers/postController.js"
import validation from "../middlewares/validateMid.js"
import {postCreateValidation,postUpdateValidation, getUserPostQueryValidation} from "../validations/post.validations.js"

const routes = express.Router() 

// jwt-user means ownership >>
routes.route("/").get(validation(getUserPostQueryValidation, "query"), protect, getUserPosts)  // Get User - Posts >> (jwt- only user date)
routes.route("/").post(validation(postCreateValidation), protect, createUserPost)  // Post User - Posts >> (jwt-only user can creates)
routes.route("/:id").patch(validation(postUpdateValidation), protect, updateUserPost)  // Update (patch) User - Posts >> (jwt- user can update)
routes.route("/:id").get(protect, getUserPostById)  // Post User By Id - Posts >> (jwt- user can update)
routes.route("/:id").delete(protect, deleteUserPost)  // Delete user - post >> (jwt- user can delete)

export default routes  