import express from "express";
const routes = express()

routes.get("/", (req, res) => {
    res.send("Organizes Routes - All routes")
})

routes.get("/profile", (req, res) => {
    res.json({
        id:"001",
        name:"Raju Badanakanti",
        collage:"SDPT",
        topic:"Express JS"
    })
})


export default routes