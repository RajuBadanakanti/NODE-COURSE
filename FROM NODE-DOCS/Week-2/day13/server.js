import express from "express"
import userRoutes from './project/routes/userRoutes.js'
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
app.use("/user", userRoutes)

const PORT = 3500;
app.listen(PORT, () => {
    console.log("App Running http://localhost:3500")
})
