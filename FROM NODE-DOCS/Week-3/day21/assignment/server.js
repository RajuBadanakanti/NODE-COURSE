/*  


*/



import express from "express"
import connectDb from "./config/db.js"
import userRoutes from "./routers/userRoutes.js"
import globalErrorHandler from "./middleware/errorHandler.js"
//--------------------------------------
import helmet from "helmet"
import cors from "cors"
import xss from "xss-clean"
import hpp from "hpp"
import rateLimit from "express-rate-limit"
import mongoSanitize from "express-mongo-sanitize"

const app = express()
app.use(helmet())
app.use(cors())
app.use(xss())
app.use(hpp())
/* const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message:"Too many requests, Try again somtimes later!",
})
app.use(rateLimit("/", limiter)) */
app.use(mongoSanitize())

// ----------------------------------------------
app.use(express.json())
connectDb() // DB >>
app.use("/users", userRoutes)

app.get("/", (req, res, next) => {
    res.send("<h1>Home Assignment Day21</h1>")
})


app.use(globalErrorHandler) // << Error Handler
// ----------------------------------------------
const PORT  = 4000;
app.listen(PORT, () => {
    console.log(`Assignment Server Running At http://localhost:${PORT}`)
})