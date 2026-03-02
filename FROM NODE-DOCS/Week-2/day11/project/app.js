import express from 'express'
import userRoutes from "./routes/userRoutes.js";

const app = express()

app.use("/user", userRoutes)

app.listen(3100, () => {
    console.log("Server Running http://localhost:3100")
})