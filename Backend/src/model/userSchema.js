const mongoose=require('mongoose')
const {Schema}=mongoose
const userSchema=new Schema({
    firstName:{
        type:String,
        required:true,
        minLength:3,
        maxLength:30
    },
    lastName:{
         type:String,
        minLength:2,
        maxLength:30
    },
    Email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true,
        immutable:true,
    },
    age:{
        type:Number,
        min:6,
        max:80,
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user",
    },
    password:{
        type:String,
        required:true,
    },
    problemSolved:{
        type:[{
            type:Schema.Types.ObjectId,
            ref:'problem',
            // unique:true
            // ye wale se error de raha hai
        }],
    }
},
{timestamps:true}
);

const User=mongoose.model("user", userSchema);
module.exports=User;