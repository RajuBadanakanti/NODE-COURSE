import express from "express"
import connectDB from "./db.js"
import userRoutes from "./routes/userRoutes.js"
// security Perpose -------------------------------------
import helmet from "helmet"
import cors from "cors" 
import hpp from "hpp"
import xss from "xss-clean"
import rateLimit from "express-rate-limit"
import mongoSanitaiz from "express-mongo-sanitize"

const app = express()

app.use(helmet())
app.use(cors())
app.use(hpp())
app.use(xss())

const limiter = rateLimit({
    "windowMs": 15 * 60 * 1000,
    "max":100,
    "message":"Too many requested sent to the server"
})

app.use("/api", limiter)
app.use(mongoSanitaiz())
app.disable("x-powered-by");
// -----------------------------------------------------
app.use(express.json())
connectDB() //  << connecting DB 
app.use("/api/v1/users", userRoutes);

app.get("/", (req, res, next) => {
    res.send("<h1>MongoDb connected</h1>")
})

app.listen(3000, () => {
    console.log("Mongo+Node Server Running http://localhost:3000")
})
