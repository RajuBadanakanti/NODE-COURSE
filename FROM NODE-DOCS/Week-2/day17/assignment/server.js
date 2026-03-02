/* **** DAY 17 ASSIGNMENT — “Async-Pro Users API”  ********
    Use:
        ✔️ async/await
        ✔️ catchAsync()
        ✔️ AppError class
        ✔️ Global error handler
        ✔️ Versioned routes /api/v1/users

    Requirements:
        1️⃣ GET all users (async delay 100ms)
        2️⃣ GET user by ID → throw 404 if not exist
        3️⃣ POST create new user (async delay)
        4️⃣ PUT update user
        5️⃣ DELETE user
        6️⃣ Use async/await everywhere
        7️⃣ No try/catch in controllers
        8️⃣ All errors handled globally
*/

import express from "express"
import userRoutes from "./routes/userRoutes.js"

const app = express()
app.use(express.json())
app.use("/api/v1/users", userRoutes)

// Globale Error Handling >>
app.use((err, req, res, next) => {
    res.status(err.statusCode || 500 ).json({success:false,
        message:err.message
    })
})

const PORT = 4000
app.listen(PORT, () => {
    console.log(`Assignment Running at http://localhost:${PORT}`)
})