import express from "express"
import { getAllUsers, deleteUserById } from "../controllers/userController.js"
import { protect, restrictTo} from "../middlewares/authMiddleware.js"

const routes = express.Router()

routes.route("/profile").get(protect, getAllUsers)
routes.route("/profile/:id").delete(protect, restrictTo("admin"), deleteUserById)

export default routes 