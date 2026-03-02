import express from 'express'
import helmet from 'helmet'
import cors from "cors"
import rateLimit from "express-rate-limit"
import xss from "xss-clean"
import hpp from "hpp"
import mongoSanitize from "express-mongo-sanitize"



// middilewares >> 
const app = express()
app.use(express.json({limit:"10kb"}))
app.use(helmet())

app.use(xss())
app.use(hpp())
app.use(mongoSanitize())
app.disable("x-powered-by");

// Rate limit
const reqLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    max:200,
    message: "Too many requests from this IP"
})

app.use("/", reqLimit)

// routes >>    
app.get("/", (req, res, next) => {
    res.status(200).json({success:true, message:"data sent!"})
})

app.all("*", (req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// server >>
const PORT = 4000;
app.listen(PORT, () => {
    console.log(` Assignment Server Running at http://localhost:${PORT}`)
})