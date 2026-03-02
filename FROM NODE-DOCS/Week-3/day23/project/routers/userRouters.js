import express from "express"
import { deleteRegUser, getAllRegUsers } from "../controllers/userController.js"
import {protect} from "../middlewares/authProMiddleware.js"

const routes = express.Router()

routes.route("/profile").get(protect, getAllRegUsers) // GET ALL
routes.route("/:id").delete(deleteRegUser) // DELETE ALL

export default routes