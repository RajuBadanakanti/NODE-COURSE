import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        minlength:3,
        trim:true,
        lowercase:true,
        required:true,

    },
    email:{
        type:String,
        trim:true,
        lowercase:true,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        minlength:6,
        select:false,
        required:true
    },
    role:{
        type:String,
        enum:["admin", "user", "moderator"], // IMPORTENT >>
        default:"user",  // IMPORTENT >>
    },
})


const User = mongoose.model("User", userSchema)
export default User