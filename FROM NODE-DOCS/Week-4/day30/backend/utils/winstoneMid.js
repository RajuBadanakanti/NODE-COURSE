import winston from "winston" 
import DailyRotaionFile from "winston-daily-rotate-file"
import fs from "fs"
import path from "path"

const logDir  = path.join(process.cwd(), "logs")
    if(!fs.existsSync(logDir)){
       fs.mkdirSync(logDir, {recursive:true}) 
    }


// instance class object = new 

const fileDailyRotateTransport = new DailyRotaionFile({
    filename:`${logDir}/%DATE%-combined.log`,
    datePattern:"YYYY-MM-DD",
    maxSize:"20m",
    maxFiles:"14d",
})

const errorDailyRotateTransport = new DailyRotaionFile({
    filename:`${logDir}/%DATE%-error.log`,
    datePattern:"YYYY-MM-DD",
    level:"error",
    maxSize:"10m",
    maxFiles:"30d",
})

const logger = winston.createLogger({
    level:"info",
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({stack:true}),
        winston.format.json()
    ),
    transports:[fileDailyRotateTransport, errorDailyRotateTransport]
})


if(process.env.NODE_ENV !== "production"){
    logger.add(new winston.transports.Console({
        format:winston.format.simple()
    }))
}