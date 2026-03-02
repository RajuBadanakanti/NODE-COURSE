import logger from "./utils/logger.js"

logger.info("I'm testing logger middleware (winston)")
logger.warn("this is a warn log")    
logger.error("this is a error log")

// Simulate an exception 
try {
    throw new Error("Something went wrong!")
} catch (err) {
    logger.error("Caught exception", err)
}   