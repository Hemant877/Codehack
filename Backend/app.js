const express=require('express');
const app=express();
const main=require('./src/config/database');
require('dotenv').config();
const cookieParser=require('cookie-parser');
const authRouter=require('./src/Router/authuser')
const redisClient=require('./src/config/redis');
const problemRouter=require('./src/Router/problemCreater');
const SubmissionRouter=require('./src/Router/Submission');
const cors =require('cors')
app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: "https://codinghack.netlify.app",
  credentials: true
}));

// implementing Routing
app.use("/user",authRouter);
app.use("/problem",problemRouter)
app.use("/submission",SubmissionRouter);



async function Connection(){

    await Promise.all([redisClient.connect(),main()])
    console.log("Connected to database");
    // app.listen((process.env.PORT),()=>{
    //     console.log(`server is listening at port ${process.env.PORT}`)
    // }) 
    app.get("/", (req, res) => {
   res.send("Codehack Backend is running!");
   });
    app.listen(process.env.PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${process.env.PORT}`);
    });
}

Connection();
// main()
// .then( async()=>{
//     console.log("Connect to database");
//      app.listen((process.env.PORT),(req,res)=>{
//     console.log(`server is listening at port ${process.env.PORT}`)
// })
// }).catch((err)=>{
//     console.log("Error occured:",err.message);
// })
// app.listen((process.env.PORT),(req,res)=>{
//     console.log(`server is listening at port ${process.env.PORT}`)
// })