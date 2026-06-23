const express=require('express');
const SubmissionRouter=express.Router();
const userMiddleware=require('../Middleware/userMiddleware')
const {SubmitProblem,Runcode,Submitdata}=require('../controllers/SubmitProblem');


SubmissionRouter.post('/data/:id',userMiddleware,Submitdata)
SubmissionRouter.post('/submit/:id',userMiddleware,SubmitProblem)
SubmissionRouter.post('/run/:id',userMiddleware,Runcode)


module.exports=SubmissionRouter;