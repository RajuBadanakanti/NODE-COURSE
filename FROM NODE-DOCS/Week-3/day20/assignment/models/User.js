import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    }, 
    age:{
        type:Number,
        min:5,
    },
    email:{
        type:String,
        required:[true, "Email Should be Email"],
        unique:true
    }
})

const User =  mongoose.model("User", userSchema)
export default User