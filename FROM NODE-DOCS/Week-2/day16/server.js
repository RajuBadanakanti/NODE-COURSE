import express from "express" 
import userRoutes from './routes/userRoutes.js'
import productRoutes from './routes/productRoutes.js'
import {logging} from './middlewares/logging.js'
import {errorHandle} from './middlewares/errorHandler.js'
const app = express()
app.use(express.json())

app.use(logging)

app.use("/api/v1/users", userRoutes)
app.use("/api/v2/products", productRoutes)

app.use(errorHandle)
app.listen(3000, () => {
    console.log("server Running at http://localhost:3000")
})