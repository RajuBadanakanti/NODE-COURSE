import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minlength:[3, "Name must be 3 characters!"],
        validate:{
            validator:function(value){
                return value.trim().length >= 3
            },
            message:"Name must contain at least 3 non-space characters!"
        }
    }, 
        lastName:{
        type:String,
        required:true,
        minlength:[1, "Name must be 3 characters!"],
        validate:{
            validator:function(value){
                return value.trim().length >= 1
            },
            message:"Name must contain at least 3 non-space characters!"
        }
    },
    age:{
        type:Number,
        required:true,
        min:2,  
    },
    email:{
        type:String,
        required:[true, "Enter Your Email"],
        unique:true,
        trim:true,
        validate:{
            validator:function(value){
                return value.endsWith("@gmail.com")
            },
            message:"Email must be Gmail!"
        }
    },
    password:{
        type:String,
        required:[true,"Enter Your Password"],
        minlength:[4, "Password must be at least 4 characters"],
        validate:{
            validator:function(value){
                return value.trim().length >= 4
            },
            message:"Empty Spaces Not Allowed!"

        }
    },
  
},
{
timestamps:true
}
)

userSchema.virtual("fullName").get(function(){
    return `${this.firstName} ${this.lastName}`
})

userSchema.methods.isAdult = function () {
  return this.age >= 18;
}

userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email});
};

// Pre-save hook
userSchema.pre("save", function() {
  console.log("Saving user:", this.fullName);
});


// Index
userSchema.index({ email: 1 });

const User = mongoose.model("User", userSchema)
export default User