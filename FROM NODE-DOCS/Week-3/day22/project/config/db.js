import mongoose from "mongoose"

const connectDb  = async () => {

    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/day22Relations")
        console.log("mongodb connected Successfully!")
    }catch(err){
        console.log("mongodb connection failed!")
        console.error(err)
        process.exit(1)
    }
}

export default connectDb; 