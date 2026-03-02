import express from "express"
import { catchAsync } from "../utils/catchAsync.js"
import { getAllUser, getUserById, createNewUser, updateUser, deleteUser } from "../controllers/userControllers.js"
import { validator } from "../middleware/userValidateMid.js"

const routes = express.Router() 

routes.route("/").get(catchAsync(getAllUser)) 
routes.route("/:id").get(catchAsync(getUserById))
routes.route("/").post(validator, catchAsync(createNewUser))
routes.route("/:id").put(validator, catchAsync(updateUser))
routes.route("/:id").delete(catchAsync(deleteUser)) 




export default routes

