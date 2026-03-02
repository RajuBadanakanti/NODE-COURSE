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
        lowercase:true,
        trim:true,
        unique:true,
        required:true,
    }, 
    password:{
        type:String,
        minlength:6,
        select:false, // importent
        required:true,
    },
    role:{
        type:String,
        enum:["user", "admin"],
        default:"user",
        required:true
    },
    photo:{
        type:String,
        default:"default.jpg"
    }

})

const User = mongoose.model("User", userSchema)
export default User 

