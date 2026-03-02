import mongoose from "mongoose"

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/Day25Multer")
        console.log("mongodb connected successfully")
    }catch(err){
        console.log("mongodb connection failed!")
        console.log(err)
        process.exit(1)
    }
}

export default connectDB