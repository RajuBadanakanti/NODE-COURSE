import express from "express"
import { login, register } from "../controllers/authController.js"
import validation from "../middlewares/validateMid.js"
import { loginValidation, registerValidation } from "../validations/auth.validation.js"

const routes  = express.Router()

routes.route("/register").post(validation(registerValidation), register)
routes.route("/login").post(validation(loginValidation), login)

export default routes  