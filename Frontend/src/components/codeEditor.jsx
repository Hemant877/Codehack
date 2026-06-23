import Editor from "@monaco-editor/react";
import { useRef, useState,useEffect } from "react";
import { RefreshCcw, Copy,Sun, Moon,Play, Send, CheckCircle, XCircle, Terminal,List} from "lucide-react";
import axiosClient from "../utilis/axioclient"
import {useSelector} from "react-redux";
import { useNavigate } from "react-router";
function MyEditor({problem,setsubmissionData,setActiveTab_1}) {
  //  drag and frop like leetcode
  const [editorHeight, setEditorHeight] = useState(80);
  const {isAuthenticated,user,loading}=useSelector((state)=>state.auth);
  const navigate = useNavigate();
  
const isDragging = useRef(false);

const startDrag = () => {
  isDragging.current = true;
};

const stopDrag = () => {
  isDragging.current = false;
};
const containerRef = useRef(null);
const onDrag = (e) => {
  if (!isDragging.current || !containerRef.current) return;

  const rect = containerRef.current.getBoundingClientRect();
  const newHeight = ((e.clientY - rect.top) / rect.height) * 100;

  if (newHeight > 20 && newHeight < 85) {
    setEditorHeight(newHeight);
  }
};

// rest content
  const [language,setlanguage]=useState('python');
const storageKey = `code_${problem._id}_${language}`;
const [value, setValue] = useState(() => {
  return localStorage.getItem(storageKey) || "";
});
   const [isDark, setIsDark] = useState(false);
   const [editorKey, setEditorKey] = useState(0);
   const [activeTab, setActiveTab] = useState("testcase");
   const [coderun,setruncode]=useState(false);
   const [Submitrun,setSubmitrun]=useState(false);
   const [Submitresult,setSubmitresult]=useState(null);
   const [results, setResults] = useState(null);

  const editorref=useRef(null);
  function handleOnMount(editor,monaco){
    editorref.current=editor;
  }
  const handleCopy=()=>{
    if(editorref.current){
      navigator.clipboard.writeText(editorref.current.getValue());
      alert("code coiped to clipboard");
    }
  }
const handleRefresh = () => {
    setEditorKey(prev => prev + 1);
  }
  // results or run code
 const handleRun = async () => {
  if (!isAuthenticated) {
    navigate("/login");
    return;
  }

  setruncode(true);

  try {
    const { data } = await axiosClient.post(
      `/submission/run/${problem._id}`,
      {
        value,      // code string
        language    // language string
      },
      { withCredentials: true }
    );

    console.log(data);
    setResults(data);

  } catch (err) {
    console.error(err);
  } finally {
    setruncode(false);
    setActiveTab("output")
  }
};

// Submit the Code 
 const handleSubmit = async () => {
  if (!isAuthenticated) {
    navigate("/login");
    return;
  }

  setSubmitrun(true);

  try {
    const { data } = await axiosClient.post(
      `/submission/submit/${problem._id}`,
      {
        value,      // code string
        language    // language string
      },
      { withCredentials: true }
    );

  console.log(data);
  setSubmitresult(data)
  // This we Required in Your Editorial Page
  setsubmissionData(data)

  } catch (err) {
    console.error(err);
  } finally {
    setSubmitrun(false);
    const text="submission"
    setActiveTab_1(text.toLowerCase())
  }
};

useEffect(() => {
  if (!problem) return;

  const saved = localStorage.getItem(storageKey);

  if (saved) {
    setValue(saved);
  } else {
    const selected = problem?.startCode.find(
      (item) =>
        item.language.toLowerCase() === language.toLowerCase()
    );

    setValue(selected?.initialCode || "Write Your Code");
  }

}, [language, problem]);

useEffect(() => {
  if (!problem) return;

  const timer = setTimeout(() => {
    localStorage.setItem(storageKey, value);
  }, 800); // save after 800ms pause

  return () => clearTimeout(timer);

}, [value, storageKey]);

  return (
    <>
    <div className="h-full bg-[#1e1e1e] rounded-2xl border border-gray-800 ">
      <div className="p-2 relative">
      <select value={language} onChange={(e) => setlanguage(e.target.value)} className="select select-bordered select-sm w-20 bg-[#1e1e1e] text-white border-white  hover:border-cyan-400">
        <option value="c++">C++</option>
        <option value="c">C</option>
        <option value="java">Java</option>
        <option value="python">Python</option>
        <option value="javascript">JavaScript</option>
        </select>
       {/* Run Code */}
       
        <div className="gap-2 flex absolute left-60 top-4 ">
           <button
          onClick={handleRun}
          className="bg-gray-700 hover:bg-gray-600 text-white px-2 py-1 rounded-lg flex items-center gap-1 shadow-lg"
        >
          <Play size={16} /> Run
        </button>

        <button
          onClick={handleSubmit}
          className="bg-green-700 hover:bg-green-400 text-white px-2 py-1 rounded-lg flex items-center gap-1 shadow-lg"
        >
          <Send size={16} /> Submit
        </button>
        </div>
         <div className="gap-5 flex absolute left-125 top-4">
          <button onClick={handleRefresh} className="text-white hover:text-cyan-300">
            <RefreshCcw size={18} />
          </button>
          <button onClick={handleCopy} className="text-white hover:text-cyan-300">
            <Copy size={18}  />
          </button>
          <button onClick={() => setIsDark(!isDark)} className="text-white">
      {isDark ? <Sun className="text-orange-400" size={20} /> : <Moon className="text-gray-600" size={20} />}
    </button>
        </div>
        </div>
        <hr className="border-t border-base-100 opacity-15 my-2" />
   
      <div  ref={containerRef} className="flex flex-col h-full w-full select-none" onMouseMove={onDrag} onMouseUp={stopDrag} onMouseLeave={stopDrag}>
      <Editor
        height={`${editorHeight}%`}
        language={language} 
        theme={isDark? "vs-dark" : "vs-light"}
        value={value}
        onChange={setValue}
        onMount={handleOnMount}
        options={{
          fontSize: 14,
          fontFamily: "Fira Code, monospace",
          minimap: { enabled: false },
          lineNumbers: "on",
          wordWrap: "on",
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          automaticLayout: true,
          padding: { top: 16, bottom: 16 },
        }}
      />
      
         {/* testcases */}
       <div onMouseDown={startDrag} className="h-[4px] w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 cursor-row-resize select-none" />
        { coderun ? 
        <div className="flex items-center justify-center h-full">
    <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
  </div>:  <div style={{ height: `${100 - editorHeight}%` }} className="bg-white overflow-y-auto p-3">
     {/* testcase content */}
      <div>
        <div className="flex gap-2 mb-3">
              <button  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md
          ${activeTab === "testcase"
            ? "bg-gray-300"
            : "bg-gray-200 hover:bg-gray-300"}`} onClick={()=>setActiveTab("testcase")}><List size={15} />Testcases</button>
              <button onClick={()=>setActiveTab("output")} className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md
          ${activeTab === "output"
            ? "bg-green-500 text-white"
            : "bg-green-400 hover:bg-green-500"}`}><Terminal size={15} />Output</button>
        </div>
         <hr className="h-5 max-w-full border-gray-400"></hr>
               {/* Testcases View */}
               { activeTab==="testcase" && (
            problem.visibleTestCases?.map((example, idx) => (
              <div
                key={idx}
                className="flex-col mb-8"
              >
             <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-gray-100 text-gray-600 text-md font-semibold">
              Case {idx + 1}
              </div>
                <div className="space-y-2 pt-3">
                 <div className="flex gap-2 text-sm">
                  <span className="font-bold text-gray-500 ">Input:</span>
                  <span className="text-blue-400 bg-green-500/5 rounded px-1">
                  {example.input.split("\n")[1]}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-gray-500">K:</span>
                    <span className="text-blue-400 bg-green-500/5 rounded px-1">
                    {example.input.split("\n")[2]}
                    </span>
                    </div>
                  </div>
                </div>
              </div>
              
            )))}
              {/* Output View */}
              { activeTab==="output" && (
                results?.testcases?.map((example,idx)=> (
                   <div
                key={idx}
                className="flex-col mb-8"
              >
                
             {example?.status?.id !== 3 ? (
              <span className="flex items-center gap-2 text-red-500 text-lg">
                <XCircle size={20} />
                {example?.status?.description}
              </span>
              ) : (
              <span className="flex items-center gap-2 text-green-500 text-lg">
                <CheckCircle size={20} />
                {example?.status?.description}
              </span>
            )}
               <br></br>
             <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-gray-100 text-gray-600 text-md font-semibold">
              Case {idx + 1}
              </div>
                <div className="space-y-2 pt-3">
                 <div className="flex-col gap-2 text-sm">
                  <span className="font-bold text-gray-500 ">Input:</span>
                  <span className="text-gray-700 bg-green-500/5 rounded px-1">
                  {example?.stdin?.split("\n")[1]}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-gray-500">K:</span>
                    <span className="text-gray-700 bg-green-500/5 rounded px-1">
                    {example.stdin?.split("\n")[2]}
                    </span>
                    </div>
                    <br></br>
                    {/* expected_output */}
                    <div  className="flex items-center gap-1">
                    <span className=" bg-green-400/2 rounded px-1">Expected : </span>
                      <span className="text-gray-700 bg-green-500/5 rounded px-1">
                           {example?.expected_output}
                    </span>
                      </div>
                      <br></br>
                      {/* your result */}
                      <div  className="flex items-center gap-1">
                    <span className="bg-green-500/5 rounded px-1">Output:</span>
                      <span className="text-green-500 bg-green-500/5 rounded px-1">
                    {example?.stdout}
                    </span>
                      </div>
                  </div>
                </div>
              </div>
                ))
              )
            },
        
  </div>
  </div>}
  
  </div>
  </div>

    </>
  );
}


export default MyEditor;

// Response From Judge 0
// {
//     "success": false,
//     "testcases": [
//         {
//             "source_code": "print(\"hii\")",
//             "language_id": 109,
//             "stdin": "4\n2 7 11 15\n9",
//             "expected_output": "0 1",
//             "stdout": "hii\n",
//             "status_id": 4,
//             "created_at": "2026-01-21T18:33:18.040Z",
//             "finished_at": "2026-01-21T18:33:18.951Z",
//             "time": "0.695",
//             "memory": 51196,
//             "stderr": null,
//             "token": "0e3eac5e-44a3-4ac9-94e1-dd263c2d1208",
//             "number_of_runs": 1,
//             "cpu_time_limit": "5.0",
//             "cpu_extra_time": "1.0",
//             "wall_time_limit": "10.0",
//             "memory_limit": 256000,
//             "stack_limit": 64000,
//             "max_processes_and_or_threads": 128,
//             "enable_per_process_and_thread_time_limit": false,
//             "enable_per_process_and_thread_memory_limit": false,
//             "max_file_size": 5120,
//             "compile_output": null,
//             "exit_code": 0,
//             "exit_signal": null,
//             "message": null,
//             "wall_time": "0.716",
//             "compiler_options": null,
//             "command_line_arguments": null,
//             "redirect_stderr_to_stdout": false,
//             "callback_url": null,
//             "additional_files": null,
//             "enable_network": false,
//             "post_execution_filesystem": "UEsDBBQACAAIACmUNVwAAAAAAAAAAAwAAAAJABwAc2NyaXB0LnB5VVQJAAPuG3Fp7htxaXV4CwABBOgDAAAE6AMAACsoyswr0VDKyMxU0gQAUEsHCG8/xJMOAAAADAAAAFBLAQIeAxQACAAIACmUNVxvP8STDgAAAAwAAAAJABgAAAAAAAEAAACkgQAAAABzY3JpcHQucHlVVAUAA+4bcWl1eAsAAQToAwAABOgDAABQSwUGAAAAAAEAAQBPAAAAYQAAAAAA",
//             "status": {
//                 "id": 4,
//                 "description": "Wrong Answer"
//             },
//             "language": {
//                 "id": 109,
//                 "name": "Python (3.13.2)"
//             }
//         }
//     ],
//     "runtime": 0,
//     "memory": 0
// }