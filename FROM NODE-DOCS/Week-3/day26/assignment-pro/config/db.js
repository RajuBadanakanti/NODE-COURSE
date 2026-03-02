import mongoose from "mongoose"

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Mongodb connected successfully")
    }catch(err){
        console.log("Mongodb connection failed!")
        console.error(err)
        process.exit(1)
    }
}

export default connectDB