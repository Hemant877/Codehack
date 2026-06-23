const problem=require('../model/problem');
const Submission=require('../model/submission');
const User=require('../model/userSchema');
const {getLanguageById,submitBatch,submitToken}=require('../utilis/problemUtility');

const Submitdata=async(req,res)=>{
    try{
        const UserId=req.result._id;
        const ProblemId=req.params.id;
        if(!UserId || !ProblemId)
        return res.status(400).send("Some field missing");

     const submitedproblem = await Submission.find({
    UserId: UserId,
    ProblemId: ProblemId
}).sort({ createdAt: -1 });
console.log(submitedproblem)
res.status(201).json({
    submitedproblem
})
    }catch(err){
        res.status(500).send("Internal Server Error",err);
    }
}
const SubmitProblem = async(req,res)=>{
    try{
        let {value,language}=req.body;
        const UserId=req.result._id;
        const ProblemId=req.params.id;
        if(!value || !language || !UserId || !ProblemId)
            return res.status(400).send("Some field missing");

        // Only handling the cpp case instead of c++
        if(language==='cpp')
            language='c++'
    // Fetching from problem database
    const Problem=await problem.findById(ProblemId);

    // Storing the Submission by user since if fails then we have code of that user and later we update with final result
    const SubmittedResult=await Submission.create({
        UserId,
        ProblemId,
        value,
        language,
        status:'pending',
        testCasesTotal:Problem.hiddenTestCases.length
    })
   
    // now we can submit code to Judge 0.
    const languageId=getLanguageById(language);
  
    const submissions=Problem.hiddenTestCases.map((testcase)=>({
        source_code:value,
        language_id:languageId,
        stdin: testcase.input,
        expected_output: testcase.output
    }))
     const SubmitBatch = await submitBatch(submissions);

     const resultToken=SubmitBatch.map((value)=>value.token);
    

     const testResult = await submitToken(resultToken);
   
     // now update the previous submission code of user final update
    let testCasesPassed = 0;
    let runtime = 0;
    let memory = 0;
    let status = 'accepted';
    let errorMessage = null;
    for(const test of testResult){
        if(test.status_id==3){
            testCasesPassed++;
            runtime=runtime+parseFloat(test.time);
            memory=Math.max(memory,test.memory);
        }else if(test.status_id==4){
           status = 'error';
           errorMessage = test.stderr;
        }else{
             status = 'wrong';
           errorMessage = test.stderr;
        }
    }

    SubmittedResult.status=status;
    SubmittedResult.testCasesPassed=testCasesPassed
    SubmittedResult.errorMessage=errorMessage
    SubmittedResult.runtime=runtime
    SubmittedResult.memory=memory
    await SubmittedResult.save();


    // ProblemId ko insert karenge userSchema ke problemSolved mein if it is not persent there.
    // // req.result == user Information

    if(!req.result.problemSolved.includes(ProblemId)){
        req.result.problemSolved.push(ProblemId)
        await req.result.save()
    }
    const accepted = (status == 'accepted')
    res.status(201).json({

      accepted,
      totalTestCases: SubmittedResult.testCasesTotal,
      passedTestCases: testCasesPassed,
      runtime,
      memory,
    });

    }catch(err){
        res.status(500).send("Internal Server Error"+err);
    }

}

const Runcode=async(req,res)=>{
     try{
        // console.log("hello");
        // console.log(req.body)
        let {value,language}=req.body;
        const UserId=req.result._id;
        // console.log(UserId);
        const ProblemId=req.params.id;
        // console.log(ProblemId)
        // console.log("1")
        // console.log(value);
        // console.log(language);
        if(!value || !language || !UserId || !ProblemId)
            return res.status(400).send("Some field missing");
        // Only handling the cpp case instead of c++
        if(language==='cpp')
            language='c++'
    // Fetching from problem database
    const Problem=await problem.findById(ProblemId);
    // console.log(Problem);
    // now we can submit code to Judge 0.
    const languageId=getLanguageById(language);
    // console.log(languageId);
    const submissions=Problem.visibleTestCases.map((testcase)=>({
        source_code:value,
        language_id:languageId,
        stdin: testcase.input,
        expected_output: testcase.output
    }))
     const SubmitBatch = await submitBatch(submissions);

     const resultToken=SubmitBatch.map((value)=>value.token);
    

     const testResult = await submitToken(resultToken);
   
     // now update the previous submission code of user final update
    let testCasesPassed = 0;
    let runtime = 0;
    let memory = 0;
    let status = true;
    let errorMessage = null;
    for(const test of testResult){
        if(test.status_id==3){
            testCasesPassed++;
            runtime=runtime+parseFloat(test.time);
            memory=Math.max(memory,test.memory);
        }else if(test.status_id==4){
           status = false;
           errorMessage = test.stderr;
        }else{
             status = false;
           errorMessage = test.stderr;
        }
    }

    // ProblemId ko insert karenge userSchema ke problemSolved mein if it is not persent there.
    // // req.result == user Information


    res.status(201).json({
      success:status,
      testcases: testResult,
      runtime,
      memory
    });

    }catch(err){
        res.status(500).send("Internal Server Error"+err);
    }


}

module.exports= {SubmitProblem,Runcode,Submitdata}

//     language_id: 54,
//     stdin: '2 3',
//     expected_output: '5',
//     stdout: '5',
//     status_id: 3,
//     created_at: '2025-05-12T16:47:37.239Z',
//     finished_at: '2025-05-12T16:47:37.695Z',
//     time: '0.002',
//     memory: 904,
//     stderr: null,
//     token: '611405fa-4f31-44a6-99c8-6f407bc14e73',