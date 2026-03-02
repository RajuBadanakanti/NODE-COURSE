/* ****** DAY 3 — Node.js Core (Internal) Modules  ******* /

/* Common bilt-in-modules:
Module--Purpose
fs--    File System (read/write files)
paths-- Handle file paths
os--    System information
url--   Parse and format URLs
events--Handle custom events
http/https--Create web servers */


const fs =  require("fs")
// IT IS CREATE NEW FILE >>
//  fs.writeFileSync(fileName.tsx, "content")
const createFile = fs.writeFileSync("dummy_d3.txt",
    "Hello! it is create alternatively\nIf you’re reading or writing text files → always use utf8\nIf you’re reading binary files (like images, videos, PDFs) → ❌ don’t use utf8")
console.log("File created!:","dummy_d3.txt\n");

// IT IS USING ADD INTO THE EXIST FILE APPEND (UPDATE) FILE >>
// fs.appendFileSync("fileName.txt","add content")
const appendFile = fs.appendFileSync("dummy_d3.txt", "\nfs/promises.readFile() → for modern ES (await) module projects")
console.log("File Updated!\n")

// IT IS USING FOR READ A FILE >>
//  fs.readFileSync(fileName.tsx, "utf8")
// Don't avoid second argument as "utf8" it convert binary to readable code
console.log("File Reading!")
const readFile = fs.readFileSync("dummy_d3.txt", "utf8")
console.log(readFile,"\n")

/* IT IS USED FOR DELETE A FILE >>
// fs.unlinkSync("filename.txt") 
const unlinkFile = fs.unlinkSync("dummy_d3.txt")
console.log("Deleted File!") */

// IT IS USED FOR MAKE/DELETE A FOLDER >>
  fs.mkdirSync("dummy");
  console.log("📁dummy: Folder created!");

// fs.rmdirSync("folderName") 
const removeFolder = fs.rmdirSync("dummy")
 console.log("📁dummy: Folder Deleted!\n")

// Rename your folder/file fs.renameSync("old", "new")
// const renameFile = fs.renameSync("file/folder name,"new file/folder name")
console.log("Fille/Folder Name renamed\n")


// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
const path = require("path");

console.log("Directory:", __dirname); // current directory path
console.log("File:", __filename); // current file path

const currentFileName = path.basename(__filename) // current file name
console.log("Current File:", currentFileName)
console.log("Extension:", path.extname(__filename)); // extention fo current file
console.log(path.join(__dirname, "folder", "folder.js\n")) // joins in current path 
// ../Node/FROM NODE-DOCS/Week-1/folder/folder.js


//  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
const os = require("os");

console.log("OS Type:", os.type());
console.log("Host Name:", os.hostname());
console.log("Total Memory:", (os.totalmem() / 1024 / 1024).toFixed(2), "MB");
console.log("Free Memory:", (os.freemem() / 1024 / 1024).toFixed(2), "MB");
console.log("Home Directory:", os.homedir());
console.log("CPU Info:", os.cpus().length, "cores\n");

//  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
const url = require("url");
console.log("URL content: ")
const myURL = new URL("https://example.com/products?id=100&cat=books");

console.log("Host:", myURL.host);
console.log("Pathname:", myURL.pathname);
console.log("Search Params:", myURL.searchParams.get("id"));

/* 
// URLS >>>>>>
------------------------------------------------------------------------------------------------------
| Property       | Example Value                                   | Meaning                        |
|----------------|-------------------------------------------------|--------------------------------|
| `href`         | `https://example.com/products?id=100&cat=books` | Full URL                       |
| `protocol`     | `https:`                                        | Protocol (https/http)          |
| `host`         | `example.com`                                   | Host name                      |
| `hostname`     | `example.com`                                   | Same as host (without port)    |
| `pathname`     | `/products`                                     | Path after the domain          |
| `search`       | `?id=100&cat=books`                             | Everything after `?`           |
| `searchParams` | `URLSearchParams` object                        | Key–value pairs (query params) |
| `hash`         | `#section`                                      | Anchor link (if any)           |

*/