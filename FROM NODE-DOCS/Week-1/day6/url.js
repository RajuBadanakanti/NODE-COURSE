const url = require("url") // uniform resource locater

const myURL = new URL("https://example.com/products?id=100&cat=books");
console.log("link", myURL.href) // for overall link
console.log("origin: ", myURL.origin) // for https://example.com
console.log("protocol", myURL.protocol) // for https
console.log("hostname", myURL.hostname) // for example.com
console.log("pathname", myURL.pathname) // for /products
console.log("search", myURL.search) // for after ? all - ?id=100&cat=books
console.log("searchParams", myURL.searchParams.get("id"))// for parameters 100

// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// Build URL Dynamically
console.log("BUILD URL DYNAMICALLY \n")
const site = new URL("http://localhost:3000")
console.log("site path", site.pathname = "/products")
console.log("site search", site.search = "?shirt&quantity=2&rating=4")
console.log(site.searchParams.get("rating"))// params after every &
console.log(site.href) // http://localhost:3000/products?shirt&quantity=2&rating=3

