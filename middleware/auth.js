const jwt =require("jsonwebtoken")

function auth(req,res,next){
    let token=req.headers.authorization?.split(" ")[1]
    
    if (!token) {
         res.status(401).json({message:"token doesn't exists, please log in and use tokens"})
    }
    try{
        const data = jwt.verify(token,"key")
        if (data) {
            next()
        }
        else{
             res.status(401).json({message:"itoken is wrong"})
        }
    }
    catch(e){
        res.status(401).json({message:"token is wrong"})
    }

}
module.exports=auth