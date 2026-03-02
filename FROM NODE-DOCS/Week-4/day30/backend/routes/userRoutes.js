import express from "express"
import { deleteUserById, getAllUsers, getUserById, updateUserById, uploadUserProfile } from "../controllers/userController.js"
import { protect, restrictTo } from "../middlewares/protect.js"
import validation from "../middlewares/validateMid.js"
import { getUsersQueryValidation, updateUserValidation } from "../validations/user.validation.js"
import uploads from "../middlewares/multerUploads.js"

const routes =  express.Router() 

routes.route("/").get(validation(getUsersQueryValidation, "query"), protect, restrictTo("admin"), getAllUsers) // get all users

routes.route("/upload-profile").post(protect, uploads.single("photo"), uploadUserProfile) // profile uploads must be before dynamic routes >>

routes.route("/:id").get(protect, getUserById) // get by id
routes.route("/:id").patch(validation(updateUserValidation), protect, restrictTo("admin"), updateUserById) // patch or update
routes.route("/:id").delete(protect, restrictTo("admin"), deleteUserById) // delete user by id


export default routes  