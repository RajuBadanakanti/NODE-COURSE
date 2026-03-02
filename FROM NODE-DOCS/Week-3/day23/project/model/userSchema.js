import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        minlength:3,
        required:true,
        lowercase:true
    },
    email:{
        type:String,
        unique:true,
        required:true,
        trim:true,
        minlength:3,
        lowercase:true
    },
    password:{
        type:String,
        minlength:6,
        trim:true,
        required:true,
        select: false, // IMPORTANT: hide password by default

    }
}, {timestamps:true}) 

const User = mongoose.model("User", userSchema)
export default User