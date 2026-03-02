import app from "./app.js";

const HOST = process.env.HOST 
const PORT = process.env.PORT 

app.listen(process.env.PORT,  () => {
    console.log(`AssignmentPro-MVC server running at ${HOST}:${PORT} `)
})