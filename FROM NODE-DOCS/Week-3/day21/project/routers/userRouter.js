import express from "express"
import { createNewUser, getAllUsers, deleteUser, updateUserById } from "../controllers/userController.js";

const router = express.Router()

router.route("/").post(createNewUser)
router.route("/").get(getAllUsers)

router.route("/:id").put(updateUserById)
router.route("/:id").delete(deleteUser)



export default router