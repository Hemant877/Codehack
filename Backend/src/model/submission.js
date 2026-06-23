const mongoose=require('mongoose');
const {Schema}=mongoose;

const SubmissionSchema=new Schema({
    UserId:{
        type:Schema.Types.ObjectId,
        ref: 'user',
        required: true,
    },
    ProblemId:{
        type:Schema.Types.ObjectId,
        ref:'problem',
        required:true,
    },
    value:{
        type:String,
        required:true,
    },
    language:{
        type:String,
        required:true,
    },
 status: {
    type: String,
    enum: ['pending', 'accepted', 'wrong', 'error'],
    default: 'pending'
  },
  runtime: {
    type: Number,  // milliseconds
    default: 0
  },
  memory: {
    type: Number,  // kB
    default: 0
  },
  errorMessage: {
    type: String,
    default: ''
  },
  testCasesPassed: {
    type: Number,
    default: 0
  },
  testCasesTotal: {  
    type: Number,
    default: 0
  }
},{
    timestamps:true
})
// Indexing wala to get fast query
const Submission=mongoose.model('submission',SubmissionSchema)
module.exports=Submission;