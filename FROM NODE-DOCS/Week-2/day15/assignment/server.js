/* ***** DAY 15 ASSIGNMENT — “Middleware Powered API”
1️⃣ express.json() middleware
2️⃣ Logging middleware (custom)
3️⃣ Authentication middleware
4️⃣ Route-level middleware
5️⃣ GET /public → static file
6️⃣ GET /secret (requires token)
7️⃣ Integrate morgan
8️⃣ Error-handling middleware 
*/
const express =  require("express")
const morgan = require("morgan")
const app = express()

// express.json() middleware
app.use(express.json()) 

//  Integrate morgan
app.use(morgan("dev"))

// GET /public → static file

// Logging middleware (custom)
app.use((req, res, next) => {
    console.log(`Logging: ${req.method} ${req.url}`)
    next()
})

// Authentication Middleware 
const auth = (req, res, next) => {
    const token = req.headers.authorization 
    if(!token || token !== "12345"){
        return res.status(401).json({success:false, message:"UnAuthorized", })
    }
    next()
}

// Route-level Middleware
const checkAdmin = (req, res, next) => {
    const isAdmin = req.query.admin 
    if(isAdmin === "true") next()
    else res.json({success:false, message:"You are Not a Admin"})
}

app.get("/", (req, res) => {
    res.send("<h1>Home Page </h1>")
})
app.use(express.static("public"))

// authentication
app.get("/secret", auth, (req, res) => {
    res.send("<h2>Congratulations! You are able to Access</h2>")
})

// Rotute Protect
app.get("/admin", checkAdmin, (req, res) => {
    res.send("<h2>Congratulations! You are an Admin Now!</h2>")
})

// ERROR - handling 
app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json(
        {
            success:false,
            message:err.message
        }
    )
})

const PORT = 4000 
app.listen(PORT,  () => {
    console.log(`Assignment Running at http://localhost:${PORT}`)
})
