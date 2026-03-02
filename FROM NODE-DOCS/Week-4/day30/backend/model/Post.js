
import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    title:{
        type:String,
        minlength:1,
        trim:true,
        required:true
    },
    content:{
        type:String,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
}, {timestamps:true})


const Post =  mongoose.model("Post", postSchema)
export default Post 