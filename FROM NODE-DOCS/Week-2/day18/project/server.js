import express from 'express'
import {userValidater} from './middlewares/userValidate.js'

const app =  express()
app.use(express.json())

const data = [{
    id:1,
    name:"Serpanch",
    age:21,
},
{
    id:2,
    name:"Vice Serpanch",
    age:21,
},
]

app.get("/", (req, res) => {
    res.json(data)
})

app.post("/",userValidater, (req, res) => {
    const {name, age} = req.body
    const newUser = {
        id: data.length + 1,
        name,
        age
    }

    data.push(newUser)
    res.json({message:"Used Created!", newUser})

})

app.listen(3000, () => {
    console.log("Server Running at http://localhost:3000")
})