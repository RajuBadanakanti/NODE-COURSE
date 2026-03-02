import multer from "multer"
import path from "path"
import fs from  "fs"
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
        cb(new Error("only images can be allowed!"), false)
    }
}

const upload = multer({
    storage,
    fileFilter,
    limits:{fileSize: 2 * 1024 * 1024}
})

export default upload
