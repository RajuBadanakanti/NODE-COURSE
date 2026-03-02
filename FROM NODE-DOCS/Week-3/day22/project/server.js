import express from "express"
import connectDb from "./config/db.js"
import userRoutes from "./routes/userRoutes.js"
import postRoutes from "./routes/postRoutes.js"
const app = express()
app.use(express.json())
connectDb() >>

app.use("/users", userRoutes)
app.use("/posts", postRoutes)


app.get("/", (req, res, next) => {
    res.send("<h1>Day22 Relations</h1>")
})

app.listen(3000, () => {
    console.log("Server Running at http://localhost:3000")
})