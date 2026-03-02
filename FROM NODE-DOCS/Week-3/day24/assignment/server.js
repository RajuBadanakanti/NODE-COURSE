/***********  🧮 DAY 24 ASSIGNMENT — Role Based API
Build:
    ✔ User model with role
    ✔ Register & Login (JWT)
    ✔ protect middleware
    ✔ restrictTo middleware

Routes:
    GET /profile → any logged-in user
    POST /admin/create → admin only
    DELETE /admin/user/:id → admin only

Test:
    user token → blocked
    admin token → allowed 
******************************************************** */

import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import globalErrorMid from "./middlewares/globeErrorMid.js"

// -----------------------------------------
import helmet from "helmet"
import cors from "cors"
import xss from "xss-clean"
import hpp from "hpp"
import rateLimit from "express-rate-limit"
import mongoSanitze from "express-mongo-sanitize"

// -------- SECURE ---------------------------------
dotenv.config()
const app = express()
app.use(helmet())
app.use(cors())
app.use(xss())
app.use(hpp())

const limit = rateLimit({
    windowMs:15 * 60 * 1000,
    max:200,
    message:"Too many request, Try after sometimes!"
})
app.use("/", limit)
app.use(mongoSanitze())
app.use(express.json())
connectDB() //>>
// -----------------------------------------
app.use("/api/v1/user/", authRoutes)
app.use("/api/v1/user/", userRoutes)

app.get("/", (req, res, next) => {
    res.send("<h1>Assignemt Day24 - roles</h1>")
})

// ----------------------------------------- 
app.use(globalErrorMid)
// -----------------------------------------
const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`Assignemt server running at http://localhost:${PORT}`)
})