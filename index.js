const express = require("express");
const mongoose = require("mongoose");

mongoose
  .connect("mongodb://127.0.0.1:27017/test")
  .then(() => console.log("connsected to db"))
  .catch((e) => console.log(e));

const Usersroute=require("./Routes/users")
const Productroute=require("./Routes/products")

const api=express()
api.use(express.json())
api.use("/files", express.static(__dirname + "/upload"));

api.use("/users",Usersroute)
api.use("/products",Productroute)
api.listen(3000,()=>console.log("Server is on 3000 port"))