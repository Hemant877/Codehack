const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");
const redisClient = require("../config/redis")
require('dotenv').config();

const adminMiddleware=async(req,res,next)=>{
    try{
        const {token} = req.cookies;

        if(!token)
            throw new Error("Token doesn't Exists")

       const payload = jwt.verify(token,process.env.JWT_SECRET_KEY);
    //    console.log(jwt.decode(token));

        const {_id}=payload;
        if(!_id)
            throw new Error("Invalid token")

        const result=await User.findById(_id)

        if(!result)
            throw new Error("user doesn't Exists")

        
        if(payload.role!="admin")
            throw new Error("Invalid token")

        // redis ke blocked list mein tho nhi
        const IsBlocked= await redisClient.exists(`token:${token}`)

        if(IsBlocked)
            throw new Error("Invalid Token")

        req.result=result;
        next();
    }catch(err){
        res.status(401).send("Error"+err);
    }
}

module.exports=adminMiddleware;