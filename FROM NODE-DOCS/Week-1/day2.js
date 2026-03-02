/**** DAY 2: Node.js Architecture + Event Loop **** */
/*  
┌───────────────────────────┐
│  Your JavaScript Code     │
└────────────┬──────────────┘
             ↓
     V8 JavaScript Engine
       (compiles JS → C++)
             ↓
   Node APIs (fs, http, os, etc.)
             ↓
     Libuv (Event Loop + Thread Pool)
             ↓
   OS (system calls, file access)

*/

Promise.resolve().then(() => {
    console.log("Promise exicuting...")
})

console.log("Starting...")


setInterval(() => {
    console.log("Timer strating...")
},2000)


console.log("Ending...")

/* OUTPUT:>>>>> objserve the order 
Starting...
Ending...
Promise exicuting...
Timer strating...
.............
*/

// YOU NEED MUST BE UNDERSTAND? Synchornous and asynchornous (use chatgpt) >>>
// Synchornous : exicutes line by line 
// Asynchornous : could not wait for exicutes