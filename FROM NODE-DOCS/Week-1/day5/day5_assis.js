const fs =  require("fs")

// Create a file
const fileName = "data.txt"
if(!fs.existsSync(fileName)){
    fs.writeFileSync(fileName,"Hello World!, This is dummy data")
}
console.log("File Created: data.txt \n")

//  Read a file 
console.log("data.txt - Reading..")
const readFile = fs.readFileSync(fileName,"utf8")
console.log(readFile,"\n")

// Update File 
const update = fs.appendFileSync(fileName, ("\nThis is Node\n"))

// rename File 
const reNamedFile = fs.renameSync(fileName, "d5.txt")
console.log("File renamed to: d5.txt\n")

const deleteFile = fs.unlinkSync("d5.txt")
console.log("d5.txt: File Deleted!\n")