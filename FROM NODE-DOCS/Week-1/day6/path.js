const path = require("path")

// Current Folder Path
const currentFolderPath = __dirname
console.log(currentFolderPath)

// Current File Path
const currentFilePath = __filename 
console.log(currentFilePath)


// Current File Name
const file = path.basename(__filename) 
console.log(file)

// Current Folder Name
const folder = path.basename(__dirname) 
console.log(folder)

// Extention of the given file
const extention = path.extname(__filename)
console.log(extention)


// JOIN path 
const newPath = path.join(__dirname, "app", "hello","dummy.txt")
console.log(newPath)
// output:C:.../Node\FROM NODE-DOCS\Week-1\day6\app\hello\dummy
