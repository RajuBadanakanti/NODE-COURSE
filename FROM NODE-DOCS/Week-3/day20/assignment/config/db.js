import mongoose from "mongoose"
const connectDB = async () => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/day20Assignment")
        console.log("MongoDb Connected Successfully!")
    } catch(err){
        console.log("MongoDb connection Filed!")
        console.error(err.message)
    }
}

export default connectDB