import { useEffect, useState,useMemo } from "react";
import axiosClient from "../utilis/axioclient";
import Header from "../components/Header";
import ProblemCard from "../components/Problemcard";
import { Search } from "lucide-react";
import ProblemAutocomplete from "../components/ProblemAutocomplete"
import { NavLink } from "react-router";

function Problems() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query,setquery]=useState('');
  const [difficulty, setDifficulty] = useState("all");
  const [acceptanceRange, setAcceptanceRange] = useState([0, 100]);
  const [selectedTag, setSelectedTag] = useState("all");

function ClearAll(){
  setDifficulty("all");
  setSelectedTag("all");
  setAcceptanceRange([0, 100]);
  setquery("");
}
// for problems to be initially
const isFiltering =
  query.length >= 3 ||
  difficulty !== "all" ||
  selectedTag !== "all" ||
  acceptanceRange[0] !== 0 ||
  acceptanceRange[1] !== 100;

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const { data } = await axiosClient.get("/problem/getAllproblem",{ withCredentials: true });
        setProblems(data.problem); // your API returns array here
      } catch (err) {
        console.log("Unable to find Problem", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProblems();
  }, []);

const filteredProblems = useMemo(() => {

  if (!isFiltering) return problems;

  return problems.filter((p) => {
    const searchMatch =
      query.length < 3 ||
      p.title?.toLowerCase().includes(query.trim().toLowerCase());

    const difficultyMatch =
      difficulty === "all" ||
      p.difficulty?.toLowerCase() === difficulty.toLowerCase();

    const acceptanceMatch =
      Number(p.acceptanceRate) >= acceptanceRange[0] &&
      Number(p.acceptanceRate) <= acceptanceRange[1];

    const tagMatch =
      selectedTag === "all" ||
      (Array.isArray(p.tags) &&
        p.tags.map((t) => t.toLowerCase()).includes(selectedTag.toLowerCase()));

    return searchMatch && difficultyMatch && acceptanceMatch && tagMatch;
  });
}, [query, problems, difficulty, acceptanceRange, selectedTag]);


// console.log(filteredProblems)
// console.log(problems);


  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner text-indigo-500 loading-lg"></span>
      </div>
    );
  }
  
  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Header-content */}
      <Header />
        {/* Searchbar */}
     <div className="w-full max-w-2xl mx-auto mt-8">
       <ProblemAutocomplete problems={problems} query={query} setQuery={setquery}/> 
       </div>

          {/* main-content */}
      <main className="max-w-6xl mx-auto py-8 px-4">
        {/* filters-problems */}
        <div className="flex flex-wrap gap-4 mb-6 ml-9">
  {/* Difficulty */}
  <select
    value={difficulty}
    onChange={(e) => setDifficulty(e.target.value)}
    className="bg-slate-700 text-white px-3 py-2 rounded-xl border border-cyan-600 "
  >
    <option value="all">All Difficulties</option>
    <option value="easy">Easy</option>
    <option value="medium">Medium</option>
    <option value="hard">Hard</option>
  </select>

  {/* Acceptance */}
  <select
    onChange={(e) => {
      const val = e.target.value;
      if (val === "low") setAcceptanceRange([0, 40]);
      if (val === "mid") setAcceptanceRange([40, 70]);
      if (val === "high") setAcceptanceRange([70, 100]);
    }}
    className="bg-slate-700 text-white px-3 py-2 rounded-xl border border-cyan-600"
  >
    <option value="">Acceptance</option>
    <option value="low">Below 40%</option>
    <option value="mid">40% - 70%</option>
    <option value="high">Above 70%</option>
  </select>

  {/* Tags */}
  <select
    value={selectedTag}
    onChange={(e) => setSelectedTag(e.target.value)}
    className="bg-slate-700 text-white px-2 py-2 rounded-xl border border-cyan-600"
  >
    <option value="all">All Tags</option>
    <option value="array">Array</option>
    <option value="dp">DP</option>
    <option value="graph">Graph</option>
    <option value="String">String</option>
    <option value="Tree">Tree</option>
    <option value="Greedy Algorithm">Greedy Algorithm</option>
    <option value="Hash">Hash</option>
  </select>
  <button className=" bg-slate-700 rounded-xl text-white border border-cyan-600 px-3 py-2" disabled={!isFiltering} onClick={ClearAll}>Clear All</button>
</div>

       <div className="ml-9 mb-6">
        <h1 className="text-3xl text-white font-bold">All Problems</h1>
        <p className="text-slate-400 text-sm mt-1">
          Practice coding problems and improve your skills — {problems.length} available
          </p>
        </div>
        {/* filter-logic */}
        <div className="flex flex-col gap-4 p-4">
  {isFiltering ? (
    filteredProblems.length > 0 ? (
      filteredProblems.map((p) => (
        <ProblemCard key={p._id} problem={p} />
      ))
    ) : (
      <p className="text-center text-slate-400 mt-6 text-2xl">
      Problem not found
    </p>
    )
  ) : problems.length > 0 ? (
    problems.map((problem) => (
      <ProblemCard key={problem._id} problem={problem} />
    ))
  ) : (
    <p className="text-center text-slate-400 mt-6 text-2xl">
      No Problem Exists
    </p>
  )}
</div>


      </main>
    </div>
  );
}

export default Problems;
