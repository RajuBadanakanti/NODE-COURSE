/* ****** The Events Module in Node.js ****** */
/* An event is something that happens in your app —
like:

A file is read
A user clicks a button
A server receives a request

Node.js handles these events using the EventEmitter class from the events module. */

// step1: create Eventemmiter instance
const fs = require("fs")
const EventEmitter = require("events")
const emitter = new EventEmitter()

// START
emitter.on("start", (name,task) => {
    console.log(`Hello! ${name}, Your task is Stated`)
    fs.appendFileSync("event.txt", `Hello! ${name}, Your task is Stated\n`)
})


// PROGRESS
emitter.on("progress",(task) => {
    console.log(`${task} is Loading...`)
    fs.appendFileSync("event.txt", `${task} is Loading...\n`)

})

// COMPLETE
emitter.on("complete",(name) => {
    console.log(`congratulation ${name} your task is completed successfully`)
    fs.appendFileSync("event.txt", `congratulation ${name} your task is completed successfully\n`)

})

emitter.emit("start", "Rajuluuu","Message") // start
emitter.emit("progress", "Message") // progress
emitter.emit("complete", "Rajuluuu","Message") // complete



/*  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

    Method	                        Type	             Description
    .on()	                     Regular listener	    Keeps listening
    .once()                      One-time listener	    Runs only once
    .emit()	                     Trigger event	        Fire custom event
    .off()	                     Remove listener	    Stop listening
    .removeAllListeners()	     Remove all	            Clear everything


*/


