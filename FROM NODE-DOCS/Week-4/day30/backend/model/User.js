import mongoose from "mongoose";
import bcrypt from "bcryptjs"


const userSchema = new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        minlength:3,
        required:true
    },
    age:{
        type:Number,
        min:5,
        max:100,
        required:true,
    },
    email:{
        type:String,
        lowercase:true,
        trim:true,
        unique:true,
        required:true
    },
    password:{
        type:String,
        minlength:6,
        select:false, // important
        required:true
    },
    role:{
        type:String,
        enum:["admin", "user"],
        default:"user", // imp
    },
    photo:{
        type:String,
        default:"default.jpg"
    }

}, {timestamps:true, toJSON:{virtuals:true}, toObject:{virtuals:true}})


// password hasing before api call >> 
userSchema.pre("save", async function(){
        if(!this.isModified("password"))return;
        this.password = await bcrypt.hash(this.password, 12) // imp 

})

// compare password >> 
userSchema.methods.comparePassword = async function(candidatePassword){
    return await bcrypt.compare(candidatePassword, this.password) // imp
}

// user relative posts >> 
userSchema.virtual("posts", {
    ref:"Post",
    localField:"_id",
    foreignField:"user"
})



const User = mongoose.model("User", userSchema)
export default User