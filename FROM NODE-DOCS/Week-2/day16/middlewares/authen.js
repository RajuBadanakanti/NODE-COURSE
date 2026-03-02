
export const authen = (req, res, next) => {
    const token = req.headers.authorization
    if(!token || token !== "12345"){
       return res.status(404).json({success:false, message:"User Not Authorized"})
    }
    next()
}


