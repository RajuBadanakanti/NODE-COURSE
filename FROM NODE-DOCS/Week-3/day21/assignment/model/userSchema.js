import mongoose from "mongoose";


const userSchema  = new mongoose.Schema({
    firstName:{
        type:String,
        minlength:3,
        trim:true,
        required:[true, "Enter at least 3 characters"],
    },
    lastName:{
        type:String,
        minlength:1,
        trim:true,
        required:true,
    },
    age:{
        type:Number,
        min:1,
        required:true
    },
    email:{
        type:String,
        unique:true,
        trim:true,
        validate:{
            validator: function(value){
                return value.endsWith("@gmail.com")
            },
            message:"Email should be example@gmail.com!"
        },
        required:[true, "Enter You Gmail"]
    },
    password:{
        type:String,
        minlength:4,
        required:[true, "Password must be 4 charaters"],
        validate:{
            validator:function(value){
                return value.length >= 4
            },
            message:"create Your password at least 3 characters"
        }
    }
},{timestamps:true})

// GET by id >> console.log(user.fullName);  // Virtual
userSchema.virtual("fullName").get(function(){
    return `${this.firstName} ${this.lastName}`
})

// Pre >>
userSchema.pre("save", function(next){
   console.log("Saving user...", this.fullName)
   next()

})

// Instance >>
userSchema.methods.isAdult = function(){
    return this.age >= 18
}

// Statics >>
userSchema.statics.findByEmail = function(email){
    return this.findOne({email})
}

// Index >>
userSchema.index({email: 1});


const User  = mongoose.model("User", userSchema)
export default User