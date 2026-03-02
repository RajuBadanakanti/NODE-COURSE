import multer from "multer"
import path from "path"
import AppError from "../utils/AppError.js"
import fs from "fs"
import crypto from "crypto"

// recommended code 
const uploadsDir = path.join(process.cwd(), "uploads/")

if(!fs.existsSync(uploadsDir)){
        fs.mkdirSync(uploadsDir, {recursive:true})
}

const storage = multer.diskStorage({
    destination:(req, file, cb) => {
        cb(null, uploadsDir)
    },
    filename: (req, file, cb) => {
        cb(null, `user${crypto.randomUUID()}${path.extname(file.originalname)}`)
    }
})

const fileFilter = (req, file, cb) => {
        if(file.mimetype.startsWith("image/")){
            cb(null, true)
        } else {
            cb(new AppError("only images can be accepted!", 400), false)
        } 
}

const uploads = multer({
    storage,
    fileFilter,
    limits:{fileSize:2 * 1024 *1024}
})

export default uploads