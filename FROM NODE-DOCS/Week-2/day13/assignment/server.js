/*  ASSIGNMENT — “Complete Users CRUD API”
    Build:  
        ✔️ GET all users
        ✔️ GET user by ID
        ✔️ POST new user
        ✔️ PUT update user
        ✔️ DELETE user
        ✔️ Error Handling
        ✔️ Logging Middleware
        ✔️ Clean MVC Structure
*/


import express from 'express'
import userRouters from './routers/userRouters.js'

const app = express()
app.use(express.json())

// LOGGING - Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`)
    next()
})

app.use("/users", userRouters)


// ERROR HANDLING - Middleware
app.use((err, req, res, next) => {
    res.status(500).json({message:"ERROR MIDDLEWARE", err})
})

const PORT  =  4000 
app.listen(PORT, () => {
    console.log(`\nServer Running At http://localhost:${PORT}`)
})