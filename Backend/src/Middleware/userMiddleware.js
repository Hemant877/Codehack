const jwt=require('jsonwebtoken');
const User=require('../model/userSchema');
const redisClient=require('../config/redis');

const userMiddleware= async (req,res,next)=>{
try{
    const {token} = req.cookies;

    if(!token)
        throw new Error("Token Doesn't exits")

    const payload=jwt.verify(token,process.env.JWT_SECRET_KEY)
    // console.log(payload);
    const {_id}=payload

    if(!_id)
        throw new Error('user Does not exits');

    const result=await User.findById(_id);

    if(!result)
        throw new Error('user not exits in database');

    // kahi blocked hua redis mein tho nhi present
    // console.log(typeof redisClient.exists);
        const IsBlocked= await redisClient.exists(`token:${token}`);

     if(IsBlocked)
            throw new Error("Invalid Token");

     req.result=result;
    //  console.log( req.result);

     next();

}catch(err)
{
    return res.status(401).json({ error: err.message });
}
}

module.exports=userMiddleware