/* **** Express Router (Advanced & Clean Code) **** */
import express from 'express'
import userRouters from './routes/userRoutes.js'

const app = express()
app.use(express.json())

/* ***** Error Handling Middleware ***** */
app.use((err, req, res, next) => {
    console.log("error :", err.message)
    next()
} )


app.use("/user", userRouters)
app.use(express.static("public")) // from index.html- stact root route /

const PORT = 3100
app.listen(PORT, () => {
    console.log(`Server Running at http://localhost:${PORT}`)
})

