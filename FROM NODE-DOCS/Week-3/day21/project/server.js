import express from "express"
import connectDb from "./config/db.js"
import userRouters from "./routers/userRouter.js"

const app = express()
app.use(express.json())
connectDb() // >>>
app.use("/day21", userRouters)

app.get("/", (req, res, next) => {
    res.send("<h1>DAY21 Running..</h1>")
}) 

app.listen(3000,() => {
    console.log("Server Running at http://localhost:3000")
})
