const {getLanguageById,submitBatch,submitToken}=require('../utilis/problemUtility');
const problem=require('../model/problem');
const User=require('../model/userSchema');
const submission=require('../model/submission');

const Createproblem=async (req,res)=>{
    // console.log(req.body);
      const {title,description,difficulty,tags,
        visibleTestCases,hiddenTestCases,startCode,
        referenceSolution, problemCreator
    } = req.body;

     try{
    for(const {language,completeCode} of  referenceSolution){
        // source_code:
        // language_id:
        // stdin: 
        // expectedOutput:
        // jude 0 want in this format
        const languageId=getLanguageById(language);
        // console.log(languageId);
        // now creating batch to submit the code or to check the code 
        const submissions=hiddenTestCases.map((testcase)=>({
             source_code:completeCode,
            language_id: languageId,
            stdin: testcase.input,
            expected_output: testcase.output
        }))
          // console.log(completeCode);
        const submitResult = await submitBatch(submissions);
          // console.log(submitResult);

          const Resulttoken=submitResult.map((value)=>value.token)
          // console.log(Resulttoken);

        const testResult=await submitToken(Resulttoken);
        for(const test of testResult){
           if(test.status_id!=3){
         return res.status(400).send("Error is Occured");
        }
        }

    }

    // we can store in our database
    const userProblem= await problem.create({
        ...req.body,
        problemCreator:req.result._id
    })
    res.status(201).send("Problem Saved Successfully");

    }catch(err){
        res.status(401).send("Error"+err);
    }
}
const Updateproblem=async (req,res)=>{
         const {title,description,difficulty,tags,
        visibleTestCases,hiddenTestCases,startCode,
        referenceSolution, problemCreator
    } = req.body;
  try{
    
     try{
    for(const {language,completeCode} of referenceSolution){
        // source_code:
        // language_id:
        // stdin: 
        // expectedOutput:
        // jude 0 want in this format
        const languageId=getLanguageById(language);
        // console.log(languageId);
        // now creating batch to submit the code or to check the code 
        const submissions=hiddenTestCases.map((testcase)=>({
             source_code:completeCode,
            language_id: languageId,
            stdin: testcase.input,
            expected_output: testcase.output
        }))
          // console.log(completeCode);
        const submitResult = await submitBatch(submissions);
          // console.log(submitResult);

          const Resulttoken=submitResult.map((value)=>value.token)
          // console.log(Resulttoken);

        const testResult=await submitToken(Resulttoken);
        for(const test of testResult){
           if(test.status_id!=3){
         return res.status(400).send("Error is Occured");
        }
        }

    }

    // we can store in our database
    // const userProblem= await problem.create({
    //     ...req.body,
    //     problemCreator:req.result._id
    // })
    // res.status(201).send("Problem Saved Successfully");
    }catch(err){
        res.status(401).send("Error"+err);
    }
    const id=req.params.id;
    const Updateproblem= await problem.findByIdAndUpdate(id,
    {
      ...req.body
    });


      res.status(200).send("Problem Updated Successfully");
  }catch(err){
    res.status(400).send("Internal server problem");
  }
}
const Deleteproblem=async (req,res)=>{
  try{
    const id=req.params.id;
    console.log(id);
    const Deleteproblem=await problem.deleteOne({_id:id});
    res.status(200).send("Problem Deleted Successfully");
  }catch(err){
    res.status(500).send("Internal server Error")
  }
}

const GetProblemById=async (req,res)=>{
  try{
    const id=req.params.id;
    if(!id)
      return res.status(404).send("Id is Missing");
    const result=await problem.findById(id);
    if(!result)
      return res.status(404).send("Problem is Missing");

    res.status(200).json(result);
  }catch(err){
    res.status(500).send("Internal Server error"+err)
  }
}
const GetAllProblem=async(req,res)=>{
  try{
    const Allproblem=await problem.find({}).select('_id title difficulty tags acceptanceRate');
     if(Allproblem.length==0)
    return res.status(404).json("Problem is Missing");

    res.status(200).json({
      problem:Allproblem
    });
  }catch(err){
    res.status(500).json("Internal Server Error"+err)
  }
}

const getProblemSolvedByuser= async(req,res)=>{
      try{
         
        const userId = req.result._id;
  
        const user =  await User.findById(userId).populate({
          path:"problemSolved",
          select:"_id title difficulty tags"
        });
        
        res.status(200).send(user.problemSolved);
  
      }
      catch(err){
        res.status(500).send("Server Error");
      }
}

const Submittedproblem=async(req,res)=>{
  try{
    const UserId=req.result.id;
    const ProblemId=req.params.id;
    const ans=await submission.find({UserId, ProblemId});
    if(ans.length==0)
      return res.status(404).send("No Submission is persent");
    res.status(200).send(ans);
  }catch(err){
    res.status(400).send("Internal server Error"+err)
  }

}


module.exports={Createproblem,Updateproblem,Deleteproblem,GetProblemById,GetAllProblem,getProblemSolvedByuser,Submittedproblem};