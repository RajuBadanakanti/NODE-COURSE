import mongoose from "mongoose"

const connectDB = async () => {
    try{
        
        await mongoose.connect("mongodb://127.0.0.1:27017/refTokensD31")
        console.log("Mongodb connected successfully")

    }catch(err){
        console.log("Mongodb connection failed!")
        console.error(err)
        process.exit(1)
    }
}


export default connectDB