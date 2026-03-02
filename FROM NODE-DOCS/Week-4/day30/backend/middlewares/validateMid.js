

const validation = (schema, property = "body") => {
    return (req, res, next) => {
        const {error, value} = schema.validate(req[property], {  abortEarly: false, stripUnknown: true})

        if(error){
            // bad request (400)
            return res.status(400).json({
                message:"validation error",
                error:error.details.map(e => e.message.replace(/"/g, "")) // imp
            })
        } 

    req[property] = value // imp
    next()

    }
}

export default validation