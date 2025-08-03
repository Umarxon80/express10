const mongoose = require("mongoose")
const joi=require("joi")

const ProductShema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true,
        max:10000000,
        min:1
    },
    img:{
        type:String,
    },
    category:{
        type:mongoose.Types.ObjectId,
        ref:"Category"
    }
})

const Product=mongoose.model("Product",ProductShema)

const productValidator=joi.object({
    name:joi.string().max(100).min(1).required(),
    price:joi.number().max(10000000).min(1).required(),
    img:joi.string(),
    category:joi.string()

})


module.exports={Product,productValidator}