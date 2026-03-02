import express from "express"
import {login, register} from "../controllers/authController.js"

const routes = express.Router()

routes.route("/register").post(register) // register >> 
routes.route("/login").post(login) // login >> 

export default routes