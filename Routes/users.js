const mongoose=require("mongoose")
const joi=require("joi")
const bcrypt=require("bcrypt")
const express= require("express")
const {User,userVerification}=require("../modules/users")
const jwt=require("jsonwebtoken")
const key="key"
const app=express.Router()
const auth=require("../middleware/auth")
const {totp}=require("otplib")
const nedemailer=require("nodemailer")
const rolecheck=require("../middleware/role")

totp.options = {step:60,digest:"10"}

const emailTransporter=nedemailer.createTransport({
    service:"gmail",
    auth:{
        user:"umarhonsultanov3@gmail.com",
        pass:"ngon afkb ufzm gbdb"
    }
})


app.get("", auth,async (req,res)=>{
    let data= await User.find()
    res.send(data)
})

app.post("/send", async (req,res)=>{
    const {email}=req.body
    const otp=totp.generate(email+key)
    try{
        await emailTransporter.sendMail({
            from:"umarhonsultanov3@gmail.com",
            to:email,
            subject:"verification",
            text:`your verification code ${otp}`
        })
        res.send({message:`Otp is send to ${email}`})
    }catch(e){
        res.send({message:e.message})
    }

})
app.post("/verify", async (req,res)=>{
    const {email,otp}=req.body
    const verify=totp.check(otp,email+"hello")
    res.send({verify})
})


app.post("/register", async(req,res)=>{
    let body=req.body
   try {
    let fuser= await User.findOne({email:body.email})       
    if (fuser) {
        return res.status(400).send({message:"bunday foydalanuvchu mavjud"})
    }
    let {value,error}=userVerification.validate(body)
    if (error) {
       return res.status(400).send(error.details[0].message)
    }
    let hash=bcrypt.hashSync(body.password,10)    
    let user=new User({...value,password:hash})
    await user.save()
    res.send(user)
   } catch (error) {
    res.send({message:error.message})
   }
})

app.post("/login", async (req,res)=>{
    let {email,password}=req.body
    try {
        let fuser=await User.findOne({email})
    if (!fuser) {
        return res.status(400).send({message:"bunday foydalanuvchu mavjud emas"})
    }
    const confirm=bcrypt.compareSync(password,fuser.password)
    if (!confirm) {
        return res.status(400).send({message:"password noto'g'ri"})
    }
    const token=jwt.sign({id:fuser._id, role:fuser.role},key)
    res.send({token})
    } catch (error) {
        res.send({message:error.message})
    }
})

module.exports=app