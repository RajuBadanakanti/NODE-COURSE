import express from "express"
import compression from "compression"
import errorMiddleWare from "./middlewares/errorMid.js"
import connectDB from "./config/db.js" 
import userRoutes from "./routes/userRoutes.js"
import postRoutes from "./routes/postRoutes.js"

const app = express()
connectDB() // >>
app.use(compression()) // compression >>
app.use(express.json())
 
app.use("/user/", userRoutes)
app.use("/user/", postRoutes)

app.get("/", (req, res, next) => {
    res.send("<h1>Performace & optimization - day28</h1>")
})

app.use(errorMiddleWare)

export default app 