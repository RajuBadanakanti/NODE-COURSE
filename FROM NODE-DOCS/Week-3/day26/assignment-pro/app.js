import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import postRoutes from "./routes/postRoutes.js"
import errorMiddleWare from "./middlewares/errorMid.js"
//-------------------------------------------------------------
import helmet from "helmet"
import cors from "cors"
import xss from "xss-clean"
import hpp from "hpp"
import rateLimit from "express-rate-limit"
import mongoSanitize from "express-mongo-sanitize"
// -----------------------------------------------------

dotenv.config() // .env access 
const app = express() // express
// ------------------------------
app.use(helmet())
app.use(cors())
app.use(xss())
app.use(hpp())

const limit = rateLimit({
    windowMs: 15 * 60 * 1000,
    max:200,
    message:"Too many requests!, Please try again after sometimes"
})
app.use("/", limit)
app.use(mongoSanitize())
//-----------------------------
connectDB() // >> MongoDb connection
app.use(express.json({limit:"20kb"})) // json limit
// ------------------------------------------------
app.use("/api/v1/user/", authRoutes) // authenticaions
app.use("/api/v1/user/", userRoutes) // users 
app.use("/api/v1/user/", postRoutes) // user+Posts 

app.get("/", (req, res, next) => {
    res.send("<h1>Assignment-Pro-MVC-DAY26</h1>")
})
 
app.use(errorMiddleWare) // global error

export default app