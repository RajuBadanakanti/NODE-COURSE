const errorMiddleware = (err, req, res, next) => {
    console.error(err)
    res.status(err.statusCode || 500).json({
        status:"fail!",
        message:err.message
    })
}

export default errorMiddleware