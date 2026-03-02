import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minlength:3
    }
},{timestamps:true})

userSchema.virtual("posts", {
    ref:"Post",
    localField:"_id",
    foreignField:"user"
})

userSchema.set("toJSON", {virtuals:true})

const User =  mongoose.model("User", userSchema)
export default User