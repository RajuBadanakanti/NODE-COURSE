import express from "express";
import { deleteUserById, getAllUsers, uploadImage } from "../controllers/userController.js";
import { protect, restrictTo } from "../middlewares/authMid.js";
import uploads from "../middlewares/multMid.js";

const routes = express.Router()

routes.route("/").get(getAllUsers)
routes.route("/upload-profile").post(protect, uploads.single("photo"),uploadImage) // multer >>
routes.route("/:id").delete(protect,restrictTo("admin"), deleteUserById)
 

export default routes