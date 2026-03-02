/* ******* DAY1: System Information (YOURS) Use Node’s built-in os module. ***** */

// npm install -g nodemon FOR EVREY TIME REFRESH (nodemon day1.js)

const os = require("os");

console.log("type of", os.type())
// output: type of Windows_NT

console.log("OS version of", os.version())
// output: OS version of Windows 11 Home Single Language

console.log("Home Directory:", os.homedir());
// output:C:\User\rajub

console.log("Total Memory (MB):", (os.totalmem() / 1024 / 1024).toFixed(2));
// Total Memory (MB): 7835.62

console.log("Free Memory (MB):", (os.freemem() / 1024 / 1024).toFixed(2));
// Free Memory (MB): 1279.20


// Part -2 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
const num1 = 25;
const num2 = 5;

console.log("\n------ Calculator Results ------");
console.log("Addition:", num1 + num2);
console.log("Subtraction:", num1 - num2);
console.log("Multiplication:", num1 * num2);
console.log("Division:", num1 / num2);


// Bonus Challenge >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
console.log("\nName: Raju \nDate:November-9-2025") 