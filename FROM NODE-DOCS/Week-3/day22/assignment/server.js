/*  🧮 DAY 22 ASSIGNMENT — “User → Posts Relationship API”

Build API with:
✔ Models:
    User
    Post

✔ Relationship:
    Post belongs to User
    User has many Posts (via virtual populate)

✔ Endpoints:
    POST /users
    POST /posts
    GET /posts (populate user)
    GET /users/:id (populate posts)

✔ Populate:
    Post → user
    User → posts

Test in Postman. 🔥 This assignment makes you REAL BACKEND DEVELOPER LEVEL.  */
//------------------------------------------------------------------------------------------
import express from "express"
import connectDB from "./config/db.js"
import userRoutes from "./routes/userRoutes.js"
import postRoutes from "./routes/postRoutes.js"
//--------------------------------------------------------------------
import helmet from "helmet"
import cors from "cors"
import xss from "xss-clean"
import hpp from "hpp"
import rateLimit from "express-rate-limit"
import mongoSanitize from "express-mongo-sanitize"

const app =  express()
app.use(helmet())
app.use(cors())
app.use(xss())
app.use(hpp())
const limits = rateLimit({
    windowMs: 15 * 60 * 1000,
    max:200,
    message:"Too many requests, Try after sometimes"
})
app.use("/", limits)
app.use(mongoSanitize())
// --------------------------------------------------------------
app.use(express.json())
connectDB() // >>
app.use("/api/v1/users", userRoutes)
app.use("/api/v1/posts", postRoutes)


app.get("/", (req, res, next) => {
    res.send("<h1>Assignmet Day22</h1>")
})

// ---------------------------------------------------------
const PORT = 4000
app.listen(PORT, () => {
    console.log(`Assignment ServerRunning at http://localhost:${PORT}`)
})