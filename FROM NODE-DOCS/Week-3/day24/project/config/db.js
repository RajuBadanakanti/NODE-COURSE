import mongoose from "mongoose";

const connectDb = async () => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/day24Roles")
        console.log("mongodb connected successfully")
    }catch(err){
        console.log("mongodb connection failed!")
        console.error(err)
        process.exit(1)
    }
}
export default connectDb