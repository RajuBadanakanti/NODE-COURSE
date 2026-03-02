/* *********** What is the HTTP Module? ************ */
/* The http module in Node.js allows you to:
Create a web server 🖥️
Handle client requests (GET, POST, etc.) 🌐
Send responses (HTML, JSON, plain text)
It’s one of the core built-in modules, so no installation needed.*/ 

//  Here, req = http.IncomingMessage and res = http.ServerResponse

const http = require("http");

const server = http.createServer((req, res) => {
 
  if(req.url === "/"){
    res.end("<h1>Home Page</h1>")
  }
  else if(req.url === "/about"){
    res.end("This is About Page")
  }
  else if(req.url === "/contact"){
    res.end("<h1>Contact Page</h1>")
  }
  else if (req.url === "/api"){
    res.writeHead(200, {"Content-Type":"application/json"})
    res.end(JSON.stringify([{id:"day8",fileName:"server.js"}],null,2))
  }
  else{
    res.writeHead(401,{"Content-Type":"text/html"})
    res.end("<h1>Page not found</h1>")
  }
})

server.listen(3000, () => {
  console.log("Server Strat at http://localhost:3000")
})
