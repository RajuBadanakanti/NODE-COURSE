import mongoose from "mongoose";

const postsSchema = new mongoose.Schema({
    title:{
        type:String,
        trim:true,
        minlength:1,
        required:true,
    },
    content:{
        type:String,
        trim:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true 
    },
}, {timestamps:true})


const Post =  mongoose.model("Post", postsSchema)
export default Post