import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    title:{
        type:String,
        trim:true,
        minlength:1,
        required:true,
    },
    content:{
        type:String,
        trim:true,
    },
    user:{
        type:mongoose.Types.ObjectId,
        ref:"User",
        required:true
    }

})

const Post = mongoose.model("Post", postSchema)
export default Post 