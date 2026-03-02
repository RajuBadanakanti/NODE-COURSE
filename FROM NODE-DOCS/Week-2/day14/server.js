import express from "express"
import userRoutes from './project/routes/userRoutes.js'
import AppError from "./project/utils/appError.js"
const app = express()
app.use(express.json())

// Logging middleware
app.use((req, res, next) => {
    const URL = req.url 
    const METHOD = req.method
    console.log(`${METHOD} ${URL}`)
    next()
})

// routers >>
app.use("/users", userRoutes)

// Missing Route Handler (Global 404 Handler) - Place this AFTER all routes
// 404 HANDLER
app.use((req, res, next) => {
  next(new AppError(`Cannot find ${req.originalUrl}`, 404));
});

// Error Middleware global level
app.use((err, req, res, next) => {
    console.log("ERROR:", err.message);
    res.status(err.statusCode || 500).json({
        success:false,
        message:err.message
    })
})

const PORT = 3500;
app.listen(PORT, () => {
    console.log("App Running http://localhost:3500")
})
