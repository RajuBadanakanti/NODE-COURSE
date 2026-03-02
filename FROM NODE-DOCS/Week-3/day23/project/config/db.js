import mongoose from "mongoose"

const connectDb = async () => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/day23Auth")
        console.log("Mongodb Connected Successfully!")
    }catch(err){
        console.log("MongoDb connection Failed!")
        console.error(err)
        process.exit(1)

    }
}

export default connectDb