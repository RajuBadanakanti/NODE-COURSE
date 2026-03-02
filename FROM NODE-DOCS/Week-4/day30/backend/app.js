import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
// ----------------------------------------------
import helmet from "helmet"
import cors from "cors"
import xss from "xss-clean"
import hpp from "hpp"
import rateLimit from "express-rate-limit"
import mongoSanitize from "express-mongo-sanitize"
// ----------------------------------------------->>>> 
import errorMiddleware from "./middlewares/errorMid.js"
import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import postRoutes from "./routes/postRoutes.js"
// ----------------------------------------------->>>>
dotenv.config() 
const app = express() // express
app.use(helmet())
app.use(cors())
app.use(xss())
app.use(hpp())
const limit = rateLimit({
    windowMs: 15 * 60 * 1000,
    max:200,
    message:"Too many request Please try after some times!"
})
app.use("/", limit)
app.use(mongoSanitize())
app.use(express.json())
connectDB() // << mongodb connection
// ----------------------------------------------
app.use("/api/v1/auth/", authRoutes)
app.use("/api/v1/user/", userRoutes)
app.use("/api/v1/post/", postRoutes)
app.use("/api/u1/user/", express.static("uploads")) // imp>>
// ----------------------------------------------
app.get("/", (req, res, next) => {
    res.send("<h1>DAY30 - Final Backend Project (wrap)</h1>")
})
// ----------------------------------------------
app.use(errorMiddleware) // << global error mid 

export default app