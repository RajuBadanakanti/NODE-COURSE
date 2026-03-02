import userValidSchema from "../validaters/userValidSchema.js";
import AppError  from "../utils/AppError.js"

const userValidation = (req, res, next) => {
    const {error, value} = userValidSchema.validate(req.body, {abortEarly:false, stripUnknown:true})
    // error, vlaue is valtidating and abortEartly-false shows all errors (not stoped at 1), avoid unknown req >>
    if(error){
        const message = error.details.map(err => err.message).join(",")
        return next(new AppError(message, 400))
    }

    // adding a sanitized values >>
    req.body = value 
    next()
}

export default userValidation