import mongoose from "mongoose";
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        minlength:1,
        trim:true,
        required:true
    },
    email:{
        type:String,
        trim:true,
        lowercase:true,
        unique:true,
        required:true
    },
    password:{
        type:String,
        minlength:6,
        select:false, // important >>
        required:true
    },
    refreshToken:{
        type:String,
        select:false // important >>
    }
}, {timestamps:true}) 


// Password hasing >> 
userSchema.pre("save", async function(next){
    try{
    if(!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 12)
    next()
    }catch(err){
        next(err)
    }
})

// compare Password >>
userSchema.methods.comparePassword = async function(candidatePassword){
    return await bcrypt.compare(candidatePassword, this.password)
}


const User = mongoose.model("User", userSchema)
export default User