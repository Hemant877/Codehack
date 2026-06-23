const express=require('express');
const problemRouter=express.Router();
const adminMiddleware = require('../Middleware/adminMiddleware')
const userMiddleware=require('../Middleware/userMiddleware')
const {Createproblem,Updateproblem,Deleteproblem,GetProblemById,GetAllProblem,getProblemSolvedByuser,Submittedproblem}=require('../controllers/userproblem');


// Creating the problem 
problemRouter.post("/create",adminMiddleware,Createproblem)
problemRouter.put("/update/:id",adminMiddleware,Updateproblem)
problemRouter.delete("/delete/:id",adminMiddleware,Deleteproblem)

// Getting the problem By user
problemRouter.get("/getproblem/:id",GetProblemById)
problemRouter.get("/getAllproblem",GetAllProblem)
problemRouter.get("/getProblemSolvedByuser",userMiddleware,getProblemSolvedByuser)
problemRouter.get("/Submittedproblem/:id",userMiddleware,Submittedproblem);
module.exports=problemRouter