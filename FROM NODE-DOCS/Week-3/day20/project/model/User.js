import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true, "Name is Required"]
    },
    age:{
        type:Number,
        required:true,
        min:5
    },
    email:{
        type:String,
        required:[true, "Email Should Be Email"],
        unique: true
    }
})

const User = mongoose.model("User", userSchema)

export default User