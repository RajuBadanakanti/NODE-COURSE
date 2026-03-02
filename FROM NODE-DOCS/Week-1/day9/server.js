/* **** DAY:9 Advanced Routing in Node.js **** */
/* 🧠 1. What is Routing?
Routing means deciding what response to send based on the request URL. 
ex:"/", "/about"."/contact"...etc */

// Clean Routing Using Object Map 🗺️

const http = require("http")

const routes = {
    
    "/":"<h1>Home</h1>",
    "/about":"<h1>Hii I'm Rajuluuu</h1>",
    "/contact":"<h1>Contact: rajuluu@gmail.com</h1>",
    "/api":JSON.stringify([{id:"ND8H",course:"Node", day:8, topic:"HTTP"}, {id:"ND9R",course:"Node", day:9, topic:"Routes"}],null,2)
}


const server = http.createServer((req, res) => {
    console.log("RequestURL", req.url)
    if(routes[req.url]){
        if(req.url === "/api"){
            res.writeHead(200, {"Content-Type" : "application/json"});
            res.end(routes[req.url])
        } else {
            res.writeHead(200, {"Content-Type" : "text/html"});
            res.end(routes[req.url])
        }
    } else {
        res.writeHead(404, {"Contact-Type" : "text/html"});
        res.end("<p>404 Error Page Not Found</p>")
    }

})


server.listen(3000, () => console.log("Server Runnig at http://localhost:3000"))