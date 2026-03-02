import express from "express"
import dotenv, { config } from "dotenv"
import connectDb from "./config/db.js"
import userRoutes from "./routers/userRouters.js"
import authRouter from "./routers/authRouter.js"

dotenv.config()
const app = express()

app.use(express.json())

connectDb() // DB >>
app.use("/", authRouter) // Register >>
app.use("/users", userRoutes) // All Users >>

app.get("/", (req, res, next) => {
    res.send("<h1>DAY23 HOME</h1>")
})

app.use((err, req, res, next) => {
    console.log(err)
    res.status(500 || err.statusCode).json({
        status:"failed",
        message:err.message
    })
})

app.listen(3000, () => {
    console.log("Server Running at http://localhost:3000")
})