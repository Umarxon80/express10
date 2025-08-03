const {Product,productValidator}=require("../modules/products")
const express=require("express")
const upload = require("./upload");
const api=express.Router()
const auth=require("../middleware/auth")
const rolecheck=require("../middleware/role")


api.get('/',async (req,res)=>{
    let {take=10,page=1}=req.query
    let skip=(page-1)*take
    try{
        const data = await Product.find().skip(skip).limit(take)
        res.json(data)
    }catch(e){
        res.send({message:e.message})
    }
})

api.get('/:id',rolecheck(["Owner","Admin"]),async (req,res)=>{
    let {take=10,page=1}=req.query
    let skip=(page-1)*take
    let {id}=req.params
    try{
        const data = await Product.find({category:id}).skip(skip).limit(take).populate("category")
        res.json(data)
    }catch(e){
        res.send({message:e.message})
    }
})
api.post("/",auth,upload.single("img"),rolecheck(["Owner","Admin"]), async (req,res)=>{
    if (req.file && req.file.filename) {
        req.body.img = req.file.filename;
      }
    let {value,error}=productValidator.validate(req.body)
    if (error) {
        return res.status(400).send({message:error?.details[0]?.message})
    }
    try{
        let nline=new Product(value)
    await nline.save()
    res.send(nline)
    }
    catch(e){
        res.send({message:e.message})
    }
})

api.patch("/:id",rolecheck(["Owner","Admin"]),upload.single("img"), async (req,res)=>{
    if (req.file && req.file.filename) {
        req.body.img = req.file.filename;
      }
    let {value,error}=productValidator.validate(req.body)
    if (error) {
        return res.status(400).send({message:error?.details[0]?.message})
    }
    try{
        let {id}=req.params
    let categ=await Product.findOne({_id:id})
    if (!categ) {
        return res.status(400).send({message:"Id hato"})
    }
    
    let nline=await Product.findByIdAndUpdate(id,value,{new:true})
    res.send(nline)
    }
    catch(e){
        res.send({message:e.message})
    }
})
api.delete("/:id",auth,rolecheck(["Owner"]), async (req,res)=>{
    let {id}=req.params    
    try{
        let nline=await Product.findByIdAndDelete(id)
    res.send(nline)
    }catch(e){
        res.send({message:e.message})
    }
})


module.exports=api
