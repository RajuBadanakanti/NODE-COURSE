import express from "express"
import protect from "../middlewares/authMiddleware.js"
import {getUserProfile} from "../controllers/userController.js"

const routes = express.Router()
routes.route("/profile").get(protect, getUserProfile)

export default routes