import AppError from "../utils/appError"

export const validationId = (req, res, next) => {
    const valID = Number(req.params.id)
    if(!Number.isInteger(valID) || valID <= 0){
        return next(new AppError("Invalid User ID!", 400))
    }
    next()
}
