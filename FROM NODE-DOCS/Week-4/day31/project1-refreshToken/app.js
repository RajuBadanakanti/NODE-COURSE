import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import cookieParser from "cookie-parser" // important >>

dotenv.config()
const app = express()
connectDB() // >>

app.use(express.json())
app.use(cookieParser()) // important >>

app.get("/", (req, res, next) => {
    res.send("<h1>AUTH ADVANCED - refresh tokens</h1>")
})

export default app 