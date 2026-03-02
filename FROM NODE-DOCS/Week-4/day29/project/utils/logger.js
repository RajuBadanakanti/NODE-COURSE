import winston from "winston"
import path from "path"
import fs from "fs"
import DailyRotateFile from "winston-daily-rotate-file"
import dotenv from "dotenv"
dotenv.config() // imp 

const logDir = path.join(process.cwd(), "log")

if(!fs.existsSync(logDir)){
    fs.mkdirSync(logDir, {recursive:true})
}              

// "new" is class instance object >>
const fileDailyRotateFileTransport = new DailyRotateFile({
    filename:`${logDir}/%DATE%-combine.log`,
    datePattern:"YYYY-MM-DD",
    maxSize:"20m",
    maxFiles:"14d"
})

const errorDailyRotateFileTransport= new DailyRotateFile({
    filename:`${logDir}/%DATE%-error.log`,
    datePattern:"YYYY-MM-DD",
    level:"error", // importent
    maxSize:"10m",
    maxFiles:"30d"
})


const logger  = winston.createLogger({ 
    level:"info",
    format:winston.format.combine(
        winston.format.timestamp(),
        winston.format.json(),
        winston.format.errors({stack:true})
    ),
    transports:[fileDailyRotateFileTransport, errorDailyRotateFileTransport]
})

if(process.env.NODE_ENV !== "production"){
    logger.add(
    new winston.transports.Console({
        format:winston.format.simple() 
    })
) 
}

export default logger