import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    content:{type:String},
    user:{
        type:mongoose.Types.ObjectId,
        ref:"User",
        required:true,
    }
 
})


const Posts = mongoose.model("Posts", postSchema);
export default Posts