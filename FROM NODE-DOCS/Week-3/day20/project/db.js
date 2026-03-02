import mongoose from 'mongoose'

const connectDB = async() => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/day20db")
        console.log("MongoDb Server Running Successfully")
    } catch(err){
        console.log("MongoDb Error Accured")
        console.log("Mongdb error: ", err.message)
        process.exit(1)
    }
}

export default connectDB 