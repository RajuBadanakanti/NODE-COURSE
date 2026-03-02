 const errorHandlingMid = (err, req, res, next) => {
    console.log(err)
    const status = err.statusCode || 500 
    const message = err.message || "Something went wrong"
    res.status(status).json(message)
}

export default errorHandlingMid