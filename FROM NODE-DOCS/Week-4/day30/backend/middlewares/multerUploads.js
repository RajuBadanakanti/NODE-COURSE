import multer from "multer"
import fs from "fs"
import path from "path"
import { randomUUID } from "crypto"

const uploadsDir = path.join(process.cwd(), "uploads")

if(!fs.existsSync(uploadsDir)){
    fs.mkdirSync(uploadsDir, {recursive:true})
}

const storage = multer.diskStorage({  
    destination: (req, file, cb) => {
        cb(null, uploadsDir)
        // cb(error, filename)
    },
    filename: (req, file, cb) => {
        cb(null, `user-${Date.now()}-${randomUUID()}${path.extname(file.originalname)}`)
    }
})


const fileFilter = (req, file, cb) => {
    if(!file.mimetype.startsWith("image/")){
        cb(new Error("only images can be accepted!"), false)
    }else {
        cb(null, true)
    }
}

const uploads = multer({
    storage,
    fileFilter,
    limits:{fileSize: 2 * 1024 * 1024}
})

export default uploads