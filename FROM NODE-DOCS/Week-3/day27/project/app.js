import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import errorMiddleware from "./middlewares/errorMid.js"
// ---------------------------------------------------------
dotenv.config()
const app = express()

app.use(express.json())
connectDB() // << data bese connection  

app.use("/user",authRoutes)
app.use("/user",userRoutes)

app.get("/", (req, res, next) => {
    res.send("<h1>Day27</h1>")
})
 
app.use(errorMiddleware)

export default app