import mongoose from "mongoose"

const connectDb = async () => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017")
        console.log("MongoDb connected Successfully!")

    }catch(err){
        console.log("Mongodb is not connected!")
        console.error(err)
        process.exit(1);
    }
}

export default connectDb