import { userSchema } from "../validators/userSchema.js"

export const userValidater = (req, res, next) => {
    const {value, error} = userSchema.validate(req.body, {abortEarly:false})
    
    if(error){
        return res.status(400).json(
            {status:"Fail", 
             errors: error.details.map(e => e.message)   
            }
        )
    }

    req.body = value
    next()
}