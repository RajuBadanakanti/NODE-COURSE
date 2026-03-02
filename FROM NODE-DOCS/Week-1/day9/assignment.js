/* ***** DAY9: Mini Project — “Custom Node Router” ******
🎯 Task:
1️⃣ Build a Node server
2️⃣ Handle routes /, /about, /contact, /api
3️⃣ Handle dynamic route /user/:name
4️⃣ Send 404 for others
*/


/* ***** Dynamic URL Parameters (Basic Version) *****/


const http = require("http")
const routes = {
    "/":"<h1>Home</h1>",
    "/about":"<h1>Hii My Name is Raju</h1>",
    "/contact":"<h1>Contact Details</h1>",
    "/user":"<h1>User Details</h1>"
}

const server = http.createServer((req, res) => {
    const {url} = req 
    const urlSplit = url.split("/")
    if(urlSplit[1] === "user" && urlSplit[2]){
            res.writeHead(200, {"Content-Type": "text/html"})
            res.end(`<h1>Hello this is ${urlSplit[2]} </h1>`)
            console.log("Hello")
        if(routes[url]) {
            res.writeHead(200, {"Content-Type": "text/html"})
            res.end(routes[url])
        }
    } else {
        res.end("<h1>404 ERROR</h1>")
    }
    

})

server.listen(3000, () => console.log("🚀 Dynamic Server started on http://localhost:3000"));
