import React from "react";
import { CheckCircle } from "lucide-react";
import { NavLink } from "react-router";
import Problems from "../pages/problem";

const ProblemCard = ({ problem }) => {
  const getDifficultyColor = (diff) => {
    switch (diff) {
      case "easy":
        return "bg-green-300/10 text-emerald-400 border-emerald-500/20";
      case "medium":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "hard":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      default:
        return "bg-slate-500/10 text-slate-400 border-slate-500/20";
    }
  };

  return (
    <NavLink to={`/problems/${problem._id}`} className="no-underline"  state={{ problem }} >
    <div className="group cursor-default p-3 rounded-xl border transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/5 bg-slate-800/50 border-slate-700/50 hover:bg-slate-800 hover:border-slate-600">
      {/* Header: title + difficulty */}
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-slate-200 group-hover:text-indigo-400 transition-colors">
          {problem.title}
        </h3>
      <span
  className={`px-2 py-0.5 text-xs font-medium rounded-full border uppercase ${getDifficultyColor(
    problem.difficulty
  )}`}>
    {problem.difficulty.toUpperCase()}
    </span>

      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {problem.tags.map((tag) => (
          <span
            key={tag}
            className="text-[10px] uppercase tracking-wider font-bold text-slate-500 bg-yellow-200/10 px-2 py-1 rounded"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer: acceptance rate */}
      <div className="flex items-center justify-start text-sm text-slate-400">
        <div className="flex items-center gap-1">
          <CheckCircle color="green" size={20} />
          <span>{problem.acceptanceRate}  Success</span>
        </div>
      </div>
    </div>
    </NavLink>
  );
};

export default ProblemCard;
