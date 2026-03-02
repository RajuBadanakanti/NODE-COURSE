import multer from "multer"
import path from "path"
import AppError from "../utils/AppError.js"


const storage = multer.diskStorage({
    destination:(req, file, cb) => {
        cb(null, "uploads/")
    },
    filename:(req, file, cb) => {
        cb(null, `user-${Date.now()}${path.extname(file.originalname)}`)
    }
})

const fileFilter = (req, file, cb) => {
    if(file.mimetype.startsWith("image")){
        cb(null, true)
    } else {
        cb(new AppError("only images can be allowed!"), false)
    }
}

const uploads = multer({
    storage,
    fileFilter,
    limits:{fileSize: 2 * 1024 * 1024 } // LIMIT_FILE_SIZE = 2 * 1024 * 1024 
})

export default uploads 