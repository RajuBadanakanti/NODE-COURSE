import mongoose from "mongoose"

const connectDb = async () => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/assignDay21")
        console.log("MongoDb connected Successfully!")
    }catch(err){
        console.log("MongoDb connection Filed!")
        console.error(err)
        process.exit(1);
    }
}

export default connectDb