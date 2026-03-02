import express from "express"
import { getAllRegUsers, register,  login, deleteAllUsers  } from "../controllers/authController.js"
import { protect, restricTo } from "../middlewares/authMiddleware.js"

const routes = express.Router()
routes.route("/register").post(register)
routes.route("/login").post(login)

routes.route("/all").get(protect,restricTo("admin"), getAllRegUsers) // protected +  
routes.route("/all").delete(protect, restricTo("admin", "moderator"), deleteAllUsers) // protected + 

export default routes  