import mongoose from "mongoose";
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        minlength:3,
        trim:true,
        required:true
    },
    age:{
        type:Number,
        min:0,
        max:100,
        required:true
    },
    email:{
        type:String,
        unique:true,
        trim:true,
        lowercase:true,
        required:true 
    },
    password:{
        type:String,
        select:false,
        minlength:6,
        required:true,
    },
    role:{
        type:String,
        enum:["admin", "user"],
        default:"user"
    }

}, {timestamps:true, toJSON:{virtuals:true}, toObject:{virtuals:true}})

// ---------------------------------------------------------------
// bcrypt before stroing data >> 
userSchema.pre("save", async function(){
    if(!this.isModified("password"))return;
    this.password = await bcrypt.hash(this.password, 12)
})

// compare password when you should be call in controller comparePassword("") >>
userSchema.methods.comparePassword = async function(candidatePassword){
    return await bcrypt.compare(candidatePassword, this.password)
}
// ------------------------------------------------------------------------




// user along with posts >> Virtual populate: User -> Posts
userSchema.virtual("posts", {
    ref:"Post",
    localField:"_id",
    foreignField:"user"
})

const User = mongoose.model("User", userSchema)
export default User