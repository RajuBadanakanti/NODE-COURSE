import express from "express"
import catchAsync from "../utils/catchAsync.js";
import { createUser, getAllUsers,getUserById, updateUser, deleteUser } from "../controllers/userController.js";

const routes = express.Router()

routes.route("/").post(catchAsync(createUser)) // << POST user
routes.route("/").get(catchAsync(getAllUsers)).post(catchAsync(createUser))  // << GET ALL users

routes.route("/:id").get(catchAsync(getUserById)) // << GET User By ID
routes.route("/:id").put(catchAsync(updateUser)) // << PUT user
routes.route("/:id").delete(catchAsync(deleteUser)) // << DELETE user


export default routes