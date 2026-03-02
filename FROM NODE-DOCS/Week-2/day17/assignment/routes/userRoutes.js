import express from "express"
import { getAllUsers, getUser, createNewUser, updateUser, deleteUser } from "../controllers/userControllers.js"
import {catchAsync} from '../utils/catchAsync.js'

const routes = express.Router()

routes.route("/").get(catchAsync(getAllUsers))
routes.route("/:id").get(catchAsync(getUser))
routes.route("/").post(catchAsync(createNewUser))
routes.route("/:id").put(catchAsync(updateUser))
routes.route("/:id").delete(catchAsync(deleteUser))


export default routes