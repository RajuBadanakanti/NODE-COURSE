/*  
DAY 18 ASSIGNMENT — Validated Users API
Requirements:

✔️ Use express-validator or Joi
✔️ Validate:
    name (min 3)
    age (positive)
    email (valid)
    password (min 6)

✔️ Sanitize name & email
✔️ Validate param :id
✔️ If validation fails → return JSON error
✔️ Works with POST & PUT routes
✔️ All validation inside middleware

🔥 Test all cases in Postman:
    Empty fields
    Invalid email
    Short name
    Short password
    Invalid age
*/

import express from 'express'
import userRoutes from './routes/userRoutes.js'
import {globalErrMiddleware} from './middleware/globalErrMid.js'
const app = express()

app.use(express.json())
app.use("/users", userRoutes)

app.get("/", (req, res, next) => {
    res.send("18th Day of Assignment")
})

app.use(globalErrMiddleware)

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Assignment Server Running At http://localhost:${PORT}`)
}) 