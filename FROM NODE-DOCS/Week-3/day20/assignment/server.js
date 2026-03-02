import express from "express"
import connectDB from "./config/db.js"
import userRoutes from "./routes/userRoutes.js"
import errorHandlingMid from "./middleware/globalErrorMid.js"
// ---Security protection --------
import helmet from "helmet"
import cors from "cors"
import xss from "xss-clean"
import hpp from "hpp"
import rateLimit from "express-rate-limit"
import mongoSanitize from "express-mongo-sanitize"
// -------------------------------------------------------------------
const app = express()
app.use(helmet())
app.use(cors())
app.use(xss())
app.use(hpp())
const limitation = rateLimit({
    "windowMs": 15 * 60 * 1000,
    "max": 100,
    "message":"Too Many messages Sent to the Server, Try agin Later!"
})
app.use("/api", limitation)
app.use(mongoSanitize())
app.use(express.json())
connectDB() // >> database conection
app.use("/api/v1/users", userRoutes) // >> routes
// -----------------------------------------------------------------
app.get("/", (req, res,next) => {
    res.send("<h1>Home Page</h1>")
})


app.use(errorHandlingMid)
// ------- Start Server -------------------------------
const PORT = 4000
app.listen(PORT, () => {
    console.log(`Assignment Server Runnig At: http://localhost:${PORT}`)
})