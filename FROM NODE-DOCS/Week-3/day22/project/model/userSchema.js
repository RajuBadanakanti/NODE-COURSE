import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
}, {timestamps:true})

userSchema.virtual("Posts",{
    ref:"Posts",
    localField:"_id",
    foreignField:"user"  
})
userSchema.set("toJSON", {virtuals:true})

const User = mongoose.model("User", userSchema)
export default User