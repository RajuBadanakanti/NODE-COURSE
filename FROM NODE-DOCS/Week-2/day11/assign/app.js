/*  Mini Project — Day 11 Assignment
Create:
📁 day11_assignment.js
🎯 Requirements:
1️⃣ Create server on port 4000
2️⃣ Add routes:
/ → Home, /about → About, /contact → Contact, /api/info → JSON response
3️⃣ Add middleware that prints: METHOD - URL
4️⃣ Add POST route /submit that returns the submitted JSON    */

// 1: express installation
const express = require("express")

const app = express()
app.use(express.json()) // for using json data
const PORT = 4000

// middleware, checking


app.use(express.json())
app.use((req, res, next) => {
    console.log(`Middleware works properly ${req.method}`)
    console.log(`Middleware works properly ${req.url}`)
next();
})

0

// home
app.get("/", (req, res) => {
    res.send("Hello This is Express")
})

// About
app.get("/about", (req, res) => {
    res.send("Hii My Name is Rajuluuu")
})

// Contact
app.get("/contact", (req, res) => {
    res.send("Contact: rajuluu@gmail.com")
})  

// JSON (api/info)
app.get("/api/info", (req, res) => {
    res.json({
        id:"001",
        topic:"Express",
        learning:"Express Assignment",
        course:"Node"
    })
})

// POST - (/submit)
app.post("/submit", (req, res) => {
  res.json({
    message: "Data received",
    body: req.body
  });
  console.log(req.body)
});



app.listen(PORT ,() => {
    console.log(`Running Assignment: http://localhost:${PORT}`)
})