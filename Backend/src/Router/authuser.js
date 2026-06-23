const express=require('express')
const authRouter=express.Router();
const User=require('../model/userSchema');
const bcrypt=require('bcrypt')
const Validate=require('../utilis/Validator');
const jwt=require('jsonwebtoken');
const redisClient = require('../config/redis');
const userMiddleware=require('../Middleware/userMiddleware');
const adminMiddleware = require('../Middleware/adminMiddleware');
require('dotenv').config();
// for Checking if user have login and after sometime it is re opening it
authRouter.get('/check',userMiddleware,async(req,res)=>{
  try{
    res.status(201).json({ 
      user: req.result,
      message:"user is already Logged in"
    });
  }catch(err){
    res.status(401).send('Error',err.message)
  }
})

authRouter.post('/register',async(req,res)=>{
 try {
  console.log(req.body);
    Validate(req.body);
    
    req.body.password = await bcrypt.hash(req.body.password, 10);

    const user = await User.create(req.body);
    
    const token = jwt.sign({_id: user._id, Email: user.Email, role: 'user'}, process.env.JWT_SECRET_KEY, {expiresIn: "24 * 60 * 60 * 1000"});

  res.cookie("token", token, {
  httpOnly: true,                   // JS cannot access, secure
  secure: false,                    // Must be false for localhost / HTTP
  sameSite: "lax",                  // Works on localhost
  maxAge: 24 * 60 * 60 * 1000, // 1 days in milliseconds
});
    // res.send("User registered successfully") in real life it is not in use 
    res.status(201).json({user}) // i am sending whole data of user
} catch(err) {
    console.error("Error caught:", err);
    res.status(401).send({ error: err.message });
}

})

authRouter.post("/login" ,async(req,res)=>{
    // Check user exits in database or not 
   try{
     const {Email,password}=req.body;
        if(!Email)
            throw new Error("Invalid Credentials");
        if(!password)
            throw new Error("Invalid Credentials");

    const user= await User.findOne({Email});
    if(!user)
        throw new Error("User does not exits")

    const match=await bcrypt.compare(password,user.password)
    if(!match)
        throw new Error("Invalid Credentials");

    const token=jwt.sign({_id:user._id,Email:user.Email,role:user.role},process.env.JWT_SECRET_KEY,{expiresIn:60*60});
    res.cookie('token',token,{ maxAge:60*60*100})
    // res.status(201).send("Logged In Successfully")
    res.status(201).json({user})
   }catch(err){
    res.status(401).send(err)
   }
})

authRouter.post("/logout",userMiddleware,async(req,res)=>{
  try{
      const {token}=req.cookies;
    const payload=jwt.decode(token);
    console.log(payload);
// creating the user token if not in redis database

await redisClient.set(`token:${token}`,"Blocked");
await redisClient.expireAt(`token:${token}`,payload.exp)

res.cookie('token',null,{expiresIn:new Date(Date.now())});
res.send("user logged out Successfully")
  }catch(err){
    res.status(401).send("Error",err);
  }
})

authRouter.post("/admin/register",adminMiddleware,async(req,res)=>{
  try{
          // validate the data;
    //   if(req.result.role!='admin')
    //     throw new Error("Invalid Credentials"); 
       Validate(req.body);
       const {firstName,Email,password}=req.body;
       req.body.password=await bcrypt.hash(password,10);
       const user=await User.create(req.body);
       const token=jwt.sign({_id:user._id,Email:user.Email,role:user.role},process.env.JWT_SECRET_KEY,{expiresIn:60*60});
       res.cookie("token",token,{maxAge:60*60*1000});
       res.status(201).send("User Registered Successfully")
  }catch(err)
  {
    res.status(400).send("Error"+err)
  }
})
module.exports=authRouter;