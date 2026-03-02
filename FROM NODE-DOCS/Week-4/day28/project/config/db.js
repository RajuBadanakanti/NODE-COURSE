import mongoose from "mongoose"

const connectDB = async () => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/performDay28")
        console.log("Mongodb connected successfully")
    }catch(err){
        console.error(err)
        console.log("Mongodb connection failed!")
        process.exit(1) 
    }
}

export default connectDB