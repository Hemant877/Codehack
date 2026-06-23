import {useSelector} from "react-redux";
import { useNavigate } from "react-router";
import {useState,useEffect} from "react";
import axiosClient from "../utilis/axioclient"
const History = ({problem}) => {
  // if(!submission){
  //   return(
  //     <div className="text-gray-600 px-4 py-4 ml-8">
  //       {"No Submission"}
  //     </div>
  //   )
  // }
  const [submitteddata,setsubmitteddata]=useState([]);
    const {isAuthenticated,user,loading}=useSelector((state)=>state.auth);
    const navigate = useNavigate();
    console.log(submitteddata);
    // Onetime Run
useEffect(() => {

  const fetchSubmission = async () => {

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      const { data } = await axiosClient.post(
        `/submission/data/${problem._id}`,
        { withCredentials: true }
      );

      console.log(data.submitedproblem);
      setsubmitteddata(data.submitedproblem);

    } catch (err) {
      console.error(err);
    }
  };

  fetchSubmission();

}, [isAuthenticated, problem._id]);

  // const {
  //   accepted,
  //   totalTestCases,
  //   passedTestCases,
  //   runtime,
  //   memory
  // } = submission;
  // const percentage = Math.round(
  //   (passedTestCases / totalTestCases) * 100
  // );
return (
  <div className="bg-gray-900 text-gray-200 p-4 rounded-lg shadow-md">

    <h2 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">
      Submission History
    </h2>

    {submitteddata.length === 0 ? (
      <div className="text-gray-500 py-6 text-center">
        No Submission
      </div>
    ) : (
      <div className="space-y-2">
        {submitteddata.map((item, index) => {

          const isAccepted =
            item.status.toLowerCase() === "accepted";

          return (
            <div
              key={item._id}
              className="flex justify-between items-center bg-gray-800 hover:bg-gray-700 transition p-3 rounded-md"
            >

              {/* Attempt Number */}
              <span className="text-gray-400 text-sm w-10">
                #{submitteddata.length - index}
              </span>

              {/* Status */}
              <span
                className={`px-3 py-1 text-sm rounded-full font-medium ${
                  isAccepted
                    ? "bg-green-600 text-white"
                    : "bg-red-600 text-white"
                }`}
              >
                {item.status}
              </span>
              {/* Language */}
              <span className="text-gray-300 text-sm">
                {item.language}
              </span>
              {/* Date */}
              <span className="text-gray-400 text-sm">
                {new Date(item.createdAt).toLocaleString()}
              </span>

            </div>
          );
        })}
      </div>
    )}
  </div>
);

  // return (
  //   <div className="p-6 bg-[#0f0f0f] text-white rounded-xl space-y-6">

  //     {/* Verdict */}
  //     <div className="flex items-center justify-between">
  //       <h2 className="text-xl font-semibold">Submission Result</h2>

  //       <span
  //         className={`px-4 py-1 rounded-full text-sm font-medium ${
  //           accepted
  //             ? "bg-green-500/15 text-green-400"
  //             : "bg-red-500/15 text-red-400"
  //         }`}
  //       >
  //         {accepted ? "Accepted" : "Wrong Answer"}
  //       </span>
  //     </div>

  //     {/* Testcases */}
  //     <div className="space-y-2">
  //       <div className="flex justify-between text-sm text-gray-400">
  //         <span>Test Cases</span>
  //         <span>
  //           {passedTestCases} / {totalTestCases}
  //         </span>
  //       </div>

  //       <div className="w-full h-2 bg-[#262626] rounded-full overflow-hidden">
  //         <div
  //           className={`h-full transition-all duration-500 ${
  //             accepted ? "bg-green-500" : "bg-red-500"
  //           }`}
  //           style={{ width: `${percentage}%` }}
  //         />
  //       </div>
  //     </div>

  //     {/* Metrics */}
  //     <div className="grid grid-cols-2 gap-4">

  //       {/* Runtime */}
  //       <div className="bg-[#1a1a1a] rounded-lg p-4">
  //         <p className="text-sm text-gray-400">Runtime</p>
  //         <p className="text-lg font-semibold mt-1">
  //           {runtime} ms
  //         </p>
  //       </div>

  //       {/* Memory */}
  //       <div className="bg-[#1a1a1a] rounded-lg p-4">
  //         <p className="text-sm text-gray-400">Memory</p>
  //         <p className="text-lg font-semibold mt-1">
  //           {memory} KB
  //         </p>
  //       </div>

  //     </div>
  //   </div>
  // );
};

export default History;