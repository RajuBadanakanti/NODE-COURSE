/*** DAY 12 Assignment — Mini REST API
📁 Create day12_assignment.js
🎯 Requirements:
    ✔️ Create Express server
    ✔️ Add routes:
        GET /
        GET /users
        POST /users
        PUT /users/:id
        DELETE /users/:id

    ✔️ Serve public/index.html
    ✔️ Add logging middleware
    ✔️ Add error middleware
    ✔️ Test on Postman
 
 */

const express = require("express")
const app =  express()
app.use(express.json())


// Add logging middleware >> 
app.use((req, res, next) => {
    console.log(`Method: ${req.method}\n`, `Url: ${req.url}`)
    next()
})

// Serve Static Files Middleware >>
app.use(express.static("public"));


// GET / 
app.get("/", (req, res) => {
    res.send("Welcome to Day 12 - Advanced Express.js")
})

// GET /users 
app.get("/users", (req, res) => {
    res.json(["Rajuluuu", "Vennaluuu", "ammaluuuu", "Nannalu"])
})

// POST /users
app.post("/users", (req, res) => {
    res.json({message:"User Created", data:req.body})
})


// PUT /users/:id
app.put("/users/:id", (req, res) => {
    const userId = req.params.id
    res.json({message: `User Updated : ${userId}`})
})

// DELETE /users/:id
app.delete("/users/:id", (req, res) => {
    const userId = req.params.id
    res.send(`User Deleted: ${userId}`)
})


// Error Middleware >> 
app.use((err, req, res, next) => {
    res.status(500).json({err: "Error Middleware"})
    console.log(err)
})

/*  app.get("/crash", (res, req) => {
        throw new Error("ERROR WORKING")
    })  */


const PORT = 4000
 
app.listen(PORT, () => {
    console.log(`Assignment server Running at http://localhost:${PORT}`)
}) 
