const mongoose=require("mongoose")
const joi=require("joi")


const UserShema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number
    },
    role:{
        type:String,
        default:"User"
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
})

const User=mongoose.model("User",UserShema)

const userVerification=joi.object({
    name:joi.string().required(),
    age:joi.number(),
    role:joi.string(),
    email:joi.string().required(),
    password:joi.string().required()
})

module.exports={User,userVerification}