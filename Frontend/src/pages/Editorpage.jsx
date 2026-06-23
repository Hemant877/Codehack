import { useEffect,useState,React} from "react";
import axiosClient from "../utilis/axioclient";
import { useParams ,useLocation} from "react-router";
import { BookOpen, AlertCircle } from 'lucide-react';
import Header from "../components/Header";
import MyEditor from "../components/codeEditor";
import { RefreshCcw, Copy, Settings } from "lucide-react";
import ProblemContent from "../components/ProblemContent";
import Submission from "../components/Submission";
import History from "../components/History";

function Editorpage(){
    const {id}=useParams();
    const [problem , setproblem]=useState(null);
    const [loading,setloading]=useState(true);
    const [activeTab, setActiveTab_1] = useState('description');
    const [submission,setsubmissionData]=useState(null);
    useEffect(()=>{
        const fetchProblems= async ()=>{
            try{
                const {data}=await axiosClient.get(`/problem/getproblem/${id}`,{ withCredentials:true })
                setproblem(data);
            }catch(err){
                console.log("can't able to find problem",err);
            }finally {
        setloading(false);
      }
        }
        fetchProblems();
    },[id]);

if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner text-indigo-500 loading-lg"></span>
      </div>
    );
  }
    if (!problem) {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-gray-400 text-lg animate-pulse">
        Loading problem...
      </p>
    </div>
  );
}
const components = {
  description: <ProblemContent problem={problem} />,
  history: <History problem={problem} />,
  submission: <Submission submission={submission} problem={problem} />,
};
   return (
    <>
    <Header></Header>
    <div className="flex flex-col h-full bg-[#141313] overflow-hidden border-r border-[#262626]">
      
      {/* Tabs */}
      <div className="flex border-b border-[#262626] bg-[#1a1a1a]">
        {['Description', 'History', 'Solutions','Submission','AI_hint'].map((tab) => {
          const tabKey = tab.toLowerCase();
          return (
            <button
              key={tab}
              onClick={() => setActiveTab_1(tabKey)}
              className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                activeTab === tabKey
                  ? 'border-blue-500 text-white'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* question-Content */}
    <div className="flex h-screen overflow-hidden">
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-base-300 scrollbar-track-base-100 p-6 ">    
        <div className="mb-6">
          {/* Tabs Handling */}
          <div>
            {components[activeTab]}
          </div>
          
      </div>
       
      </div>
        {/* code editor */}
        <div className="w-[50%] h-[70%] mt-5">
          <MyEditor problem={problem} setsubmissionData={setsubmissionData} setActiveTab_1={setActiveTab_1} ></MyEditor>
        </div>
    </div>
    </div>
    </>
  )
}

export default Editorpage;