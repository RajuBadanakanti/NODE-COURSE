import express from "express"
import dotenv from "dotenv";
import connectDb from "./config/db.js"
import userRoutes from "./routes/authRoutes.js"
import globalErrorMid from "./middlewares/globErrorMid.js"

dotenv.config() //>> 
const app = express()
app.use(express.json())
connectDb() //>>
app.use("/user/", userRoutes)

app.get("/", (req, res, next) => {
    res.send("<h1>Day24 - Home</h1>")
})

app.use(globalErrorMid)

app.listen(3100, () =>{
    console.log("server Runnning at http://localhost:3100")
})