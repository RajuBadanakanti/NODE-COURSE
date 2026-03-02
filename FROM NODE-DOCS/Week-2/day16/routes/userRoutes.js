import express from "express"
import { getAllUsers, getUser, createUser, updateUser, deleteUser } from "../controllers/userControllers.js"
import { authen} from '../middlewares/authen.js'
const routes = express.Router()

// get All users >> 
routes.route("/").get(authen, getAllUsers)

// get single user >> 
routes.route("/:id").get(getUser)

// post new user >> 
routes.route("/").post(createUser)

// put update user >> 
routes.route("/:id").put(updateUser)

// put update user >> 
routes.route("/:id").delete(deleteUser)


export default routes 