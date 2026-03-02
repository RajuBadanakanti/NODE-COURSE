import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        minlength:3,
        trim:true,
        required:true,
    },
    age:{
        type:Number,
        min:5,
        max:100,
        required:true,
    },
    email:{
        type:String,
        unique:true,
        lowercase:true,
        trim:true,
        required:true,
    },
    password:{
        type:String,
        minlength:6,
        select:false, // importent >> 
        required:true
    },
    role:{
        type:String,
        enum:["user", "admin"],
        default:"user",
        required:true
    },
    photo:{
        type:String,
        default: "default.jpg"  
    }
    
 
}, {timestamps:true, toJSON:{virtuals:true}, toObject:{virtuals:true} // << importent
}) 

// one-many realtion ship USER-related-POSTS
userSchema.virtual("posts",{
    ref:"Post",
    localField:"_id",
    foreignField:"user"
})

const User = mongoose.model("User", userSchema)
export default User