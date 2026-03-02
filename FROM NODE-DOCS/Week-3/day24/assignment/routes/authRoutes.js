import express from "express"
import { login, register } from "../controllers/authController.js"
import { protect, restrictTo } from "../middlewares/authMiddleware.js"

const routes = express.Router()

routes.route("/admin/create").post(protect, restrictTo("admin"), register)
routes.route("/login").post(login)

export default routes 