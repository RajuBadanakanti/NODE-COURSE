
import {schemaValidate } from "../validators/userSchema.js"

export const validator = (req, res, next) => {
    const {value, error} = schemaValidate.validate(req.body, {abortEarly:false})
    if(error){
        return res.status(400).json({
            status:"Fail",
            error: error.details.map(e => e.message)
        })
    }
    req.body = value 
    next()

}