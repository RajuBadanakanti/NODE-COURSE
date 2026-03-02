export default class AppError extends Error {
    constructor(message, statusCode){
        super(message);
        this.message = message;
        this.statusCode = statusCode 
        this.status = `${statusCode}`.startsWith(4) ? "Filded" : "Error"
        Error.captureStackTrace(this, this.constructor)
    }
}