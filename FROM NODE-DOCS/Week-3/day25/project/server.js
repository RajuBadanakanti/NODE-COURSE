import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import globeErrorMid from "./middlewares/errorMid.js"
import authRoutes from "./routes/authRoutes.js"
import User from "./model/User.js"
import {protect, restrictTo} from "./middlewares/authMid.js"
import AppError from "./utils/AppError.js"
import uploads from "./middlewares/multerMId.js"

dotenv.config() // >>
const app = express()
app.use(express.json())
connectDB() // >>

app.use("/api", authRoutes)
app.use("/uploads", express.static("uploads")); // static >> 

app.get("/", (req, res, next) =>{
    res.send("<h1>DAY 25: Multer/fileUploads </h1>")
})

// TESTING >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
app.get("/api/all", async (req, res, next) => {
    try{
        const allUsers = await User.find()
        res.status(200).json(allUsers)
    }catch(err){
        next(err)
    }
})

// file uploads >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
app.post("/api/upload-profile", uploads.single("photo"),  async (req, res, next) => {
    try{
        req.user.photo = req.file.filename
        await req.user.save()
        
        res.status(200).json({
        success: true,
        message: "Profile image uploaded successfully",
        file: req.file
        });
    }catch(err){
        next(err)
    }
})

app.delete("/api/all/:id", protect, restrictTo("admin"), async (req, res, next) => {
    try{
        const user = await User.findByIdAndDelete(req.params.id)
        if(!user)return next(new (AppError("User Not Found", 404)))
        res.status(200).json({message:"User Deleted!", user:user.name})
    }catch(err){ 
        next(err)
    }
})

// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
app.use(globeErrorMid)

app.listen(3500, () => {
    console.log("Server Running at http://localhost:3500")
})


