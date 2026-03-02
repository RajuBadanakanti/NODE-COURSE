import mongoose from "mongoose"

const connectDB  = async() => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/pmTestDay27")
        console.log("mongodb connected successfully")
    }catch(err){
        console.log("monogodb connection failed!")
        console.error(err)
        process.exit(1)
    }
}

export default connectDB