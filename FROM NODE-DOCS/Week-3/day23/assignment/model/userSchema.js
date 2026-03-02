import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        minlength:3,
        trim:true,
        required:true,
    },
    email:{
        type:String,
        trim:true,
        lowercase:true,
        required:true,
        unique:true
    },
    password:{
        type:String,
        minlength:6,
        required:true,
        select:false, // Importent >>
    }
})

const User = mongoose.model("User", userSchema)
export default User