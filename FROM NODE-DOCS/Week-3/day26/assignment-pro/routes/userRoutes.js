import express from "express"
import { createUser, deleteUserByID, getAllUsers, getUserByID, updateUserByID, profileUploads } from "../controllers/userController.js"
import userValidation from "../middlewares/userValidMid.js"
import {protect, restrictTo} from "../middlewares/authMids.js"
import uploads from "../middlewares/multMid.js"
const routes = express.Router()

routes.route("/profile-images").post(protect, uploads.single("photo"), profileUploads)
routes.route("/").get(protect, getAllUsers) // ALL USERS >> 
routes.route("/").post(protect, restrictTo("admin"), userValidation, createUser) // POST USER >> 
routes.route("/:id").get(protect, getUserByID) // GET USER BY ID >>
routes.route("/:id").put(protect,  restrictTo("admin"), updateUserByID) // UPDATE BY ID >> 
routes.route("/:id").delete(protect,restrictTo("admin"), deleteUserByID) // DELETE BY ID >>

export default routes    