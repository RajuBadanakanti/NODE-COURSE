// ***** Introduction to Express.js ***** */
// installation >>  "npm install express"

// create a server-1
/* ***** app.METHOD("PATH", (REQUEST, RESPONSE) => { res.send("...")})  ***/
/*** You MUST enable this to receive POST data: "app.use(express.json())"  ***/

const express = require("express")
const app = express()
app.use(express.json())

const data = [{
    id:"NE11",
    topic:"Express",
    day:"Day 11",
    course:"Node"
},
{
    id:"NED12",
    topic:"Express Deep",
    day:"Day 12",
    course:"Node"
},
]

// MIddileware must be on top >>
app.use((req, res, next) => {
  console.log(`📩 ${req.method} ${req.url}`);
  next(); // continue
});


app.get("/", (req, res) => {
    res.redirect("/api/user");

});

app.get("/api/user", (req, res) => {
    res.json(data)

});


app.listen(3000, () => {
    console.log("Server Running at http://localhost:3000")
})

/*  ****   POST - CREATE
app.post("/login", (req, res) => {
    res.send("LOGIN USER - post request")
})

// PUT - UPDATE
app.put("/update", (req, res) => {
    res.send("UPDATED - update request")
})

//DELETE - REMOVE/DELETE 
app.delete("/delete", (req, res) => {
    res.send("DELETE - delete request")
})
 ***** */