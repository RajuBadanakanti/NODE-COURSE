import { userValidation } from "../validations/userValidSchema.js"

export const userValidate = (req, res, next) => {
    const {value, error} = userValidation.validate(req.body, {abortEarly:false})
    if(error){
        return res.status(401).json({
            message:"Validation Error",
            error: error.details.map(e => e.message)
        })
    }
    req.body = value

    next()

}