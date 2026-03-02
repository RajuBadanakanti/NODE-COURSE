/* **** Now we create separate route files using express.Router() — used in all real projects. **** */
import express from 'express'
const router = express.Router()



// Home - GET 
router.get("/", (req, res) => {
    res.send("Home Page - All Routers")
})

// Profile - GET
router.get("/profile", (req, res) => {
    res.send("It is my Profile Page")
})

// Create - POST
router.post("/create", (req, res) => {

    const data = req.body
    res.json({message:"Updated Data", data})
}) 

// Search 
router.get("/search", (req, res) => {
    const {keyword, limit} = req.query 
    res.json({keyword, limit})
})

// ERROR message - GET
router.get("/crash", (req, res) => {
  throw new Error("App Crashed")
});
 


/*  ** Params - Every time static routes must above on dyanamic routes ** */
// Dynamic Route
router.get("/:id", (req, res) => {
  res.send(`User ID: ${req.params.id}`);
}); 

// PUT - update
router.put("/update/:id", (req, res) => {
    res.json({message:"User Updated", id:req.params.id})
})

// DELETE - delete 
router.delete("/delete/:id", (req, res) => {
    const paramsId = req.params.id
    res.send(`Data Deleted! ${paramsId}`)
})


export default router