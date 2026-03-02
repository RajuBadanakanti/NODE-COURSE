import express from "express"
import dotenv from "dotenv"
import errorMid from "./middlewares/globeErrorMid.js"
import connectDb from "./config/db.js"
import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
// ------------------------------------------------------------------
import helmet from "helmet"
import cors from "cors"
import xss from "xss-clean"
import hpp from "hpp"
import rateLimit from "express-rate-limit"
import mogoSanitize from "express-mongo-sanitize"
dotenv.config() // >>
//----------------------------------------------------------------
const app = express()
app.use(helmet())
app.use(cors())
app.use(xss())
app.use(hpp())
const limits = rateLimit({
    windowMs: 15 * 60 * 1000,
    max:200,
    message:"Too many requests, Try after sometimes!"
})
app.use("/", limits)
app.use(mogoSanitize())
app.use(express.json())
connectDb() // >>
//--------------------------------------------------------------
app.use("/api/v1/user/", authRoutes)
app.use("/api/v1/user/", userRoutes)

app.get("/", (req, res, next) => {
    res.send("<h1>Assignment Day23</h1>")
})

app.use(errorMid) // << 
// ----------------------------------------------------------
const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`Assignment Server Runnnig at http://localhost:${PORT}`)
})