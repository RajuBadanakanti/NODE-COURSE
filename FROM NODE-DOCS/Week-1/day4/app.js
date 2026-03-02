/* ***** DAY4:  Node.js Modules & Exports/Imports ***** */

/*🔹 require("module")
Used to import from another file. */

/*🔹 module.exports
Used to export logic (functions, objects, etc.) so other files can use them. */

// multiple exports
const maths  =  require("./mathsUtil")

console.log("Addition: ", maths.add(10, 5))
console.log("Substraction: ", maths.sub(10, 5))
console.log("Multiplication: ", maths.mul(10, 5))
console.log("Division: ", maths.div(10, 5),"\n")

// single exports
const greeting = require("./greet")
console.log(greeting("Raju Badanakanti"),"\n")

// importing shortCurt exports
const shortcut = require("./shortcut")
console.log("Squere of number (shortcut exports method): ", shortcut.squere(2)) // 4
console.log("Cube of number (shortcut exports method): ", shortcut.cube(2)) // 8


/* ES6 export/import >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>  

>> const message = (props) => {
    return "Hello!,if you can add type:module, I will be works ES6"
}
export default message


>> import message from './message'
*/