import mongoose from "mongoose"

const connectDb = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Mongodb connected successfully.")
    }catch(err){
        console.log("mongodb is not connected!")
        console.error(err)
        process.exit(1)
    }
} 

export default connectDb