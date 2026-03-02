import mongoose from "mongoose"

const connectDB = async () => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/assignDay22")
        console.log("Mongodb connected successfully!")
    }catch(err){
        console.log("MongoDb connection Failed!")
        console.error(err)
        process.exit(1)
    }
}

export default connectDB