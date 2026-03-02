import express from 'express'
import morgan from 'morgan'

const app = express()
app.use(express.json())
app.use(morgan("dev")) // 

// dummy authentication >>
const auth = (req, res, next) => {
    const token = req.headers.authorization
    if(!token || token !== "12345"){
        return res.json({mesaage:"UnAuthorized", note:"Your Not eligible to see this"})
    }
    next()
}

// if authentication is (token) you will see this then You will get Error message
app.get("/secure", auth, (req, res) => {
    res.send("<h1>Well Come Back Rj</h1>")
})

// Admincheck Protected Routes >> 
const checkAdmin = (req, res, next) => {
    const isAdmin = req.query.admin
    if(isAdmin === "true") next()
    else res.status(403).json({success:false, message: "You are Not a admin"})
      
}

app.get("/admin", checkAdmin, (req,res) => {
    res.send("<h2>Route Protected Middileware checking successfully.</h2>")
})


// ERROR Handling - This should ALWAYS be the LAST middleware.
app.use((err, req, res, next) => {
    res.status(500).json({message:err.mesaage});
})


app.listen(3000, () => {
    console.log("Server Runnig at http://localhost:3000")
})

/* 
Real Request → Response Lifecycle
Client sends request
       ↓
Middleware #1
       ↓
Middleware #2
       ↓
Route Handler
       ↓
Response Sent to Client

*/