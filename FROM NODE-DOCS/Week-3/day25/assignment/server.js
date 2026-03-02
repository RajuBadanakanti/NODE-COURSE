import express from "express"
import connectDB from "./config/db.js"
import dotenv from "dotenv"
import errorMid from "./middlewares/errorMid.js"
import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
// ----------------------------------------------------------
import helmet from "helmet"
import cors from "cors"
import xss from "xss-clean"
import hpp from "hpp"
import rateLimit from "express-rate-limit"
import mongoSanitize from "express-mongo-sanitize"
// -------------------------------------------------------------
dotenv.config() // >>
const app = express()

app.use(helmet())
app.use(cors())
app.use(xss())
app.use(hpp())
const limit = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message:"Too many requests, Try after sometimes!"
})
app.use("/", limit)
app.use(mongoSanitize())
connectDB() // >>
app.use(express.json())
// ----------------------------------------------------------
app.use("/api/v1/user/", authRoutes)
app.use("/api/v1/user/", userRoutes)
app.use("/uploads", express.static("uploads")) // image view >>

app.get("/", (req, res, next) => {
    res.send("<h1>Assignment Day25- multer</h1>")
})

app.use(errorMid)
// ----------------------------------------------------------
const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`Assignment Server Running at http://localhost:${PORT}`)
})
