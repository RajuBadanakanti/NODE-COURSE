import bcrypt from "bcryptjs"
import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        minlength:3,
        trim:true,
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
        minlength:6,
        select:false, // importent 
        required:true
    },
    role:{
        type:String,
        enum:["admin", "user"],
        default:"user"
    }

}, {timestamps:true, toJSON:{virtuals:true}, toObject:{virtuals:true}})

userSchema.virtual("nameLength").get(function(){
    return this.name.length
})


// Password bcrypt >> (best practice) :
/* “I handle password hashing using a Mongoose pre-save middleware to centralize security logic,
 and I only use bcrypt.compare in controllers during authentication. */

userSchema.pre("save", async function(){
    // this = current directory
    if(!this.isModified("password"))return 
    // skip if password not modified << 

    // passwprd hasing >> 
    this.password = await bcrypt.hash(this.password, 12)
 
})

const User = mongoose.model("User", userSchema)
export default User