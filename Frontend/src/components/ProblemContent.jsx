import { BookOpen, AlertCircle } from "lucide-react";

const DifficultyBadge = ({ difficulty }) => {
  const colors = {
    easy: 'bg-green-500/10 text-green-500',
    medium: 'bg-yellow-500/10 text-yellow-500',
    hard: 'bg-red-500/10 text-red-500'
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-md font-semibold ${colors[difficulty.toLowerCase()]}`}>
      {difficulty.toLowerCase()}
    </span>
  );
};
const ProblemContent = ({ problem }) => {
  if (!problem) {
    return (
      <div className="text-gray-400 p-6">
        Loading problem...
      </div>
    );
  }

  return (
    <>
      {/* ---------- TITLE ---------- */}
      <div>
        <h1 className="text-2xl font-bold text-white mb-3">
          {problem.title}
        </h1>
      </div>

      {/* ---------- DIFFICULTY + TAGS ---------- */}
      <div className="flex items-center gap-3 mb-4">
        <DifficultyBadge difficulty={problem.difficulty} />
        <div className="flex gap-2">
          {problem.tags?.map((tag) => (
            <span
              key={tag}
              className="text-xs text-gray-400 bg-[#262626] px-2 py-0.5 rounded border"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* ---------- DESCRIPTION ---------- */}
      <div className="prose prose-invert max-w-none">
        <p className="whitespace-pre-wrap leading-relaxed text-gray-300 mb-6">
          {problem.description}
        </p>

        {/* ---------- EXAMPLES ---------- */}
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <BookOpen size={18} className="text-blue-500" />
          Examples
        </h3>

        <div className="space-y-6 mb-8">
            
          {problem.visibleTestCases?.map((example, idx) => (
            
            <div
              key={idx}
              className="bg-[#1a1a1a] rounded-lg p-4 border border-[#262626]"
            >
              <h4 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                Example {idx + 1}
              </h4>

              <div className="space-y-2">
                {/* Input */}
                
                <div className="flex gap-2 text-sm flex-wrap">
                  <span className="font-bold text-gray-500">
                    Input:
                  </span>
                  <span className="text-blue-400 bg-green-500/5 rounded px-1">
                    { example.input?.split("\n")[1]}
                  </span>

                  <div className="flex items-center gap-1">
                    <span className="font-bold text-gray-500">
                      K:
                    </span>
                    <span className="text-blue-400 bg-green-500/5 rounded px-1">
                      { example.input?.split("\n")[2]}
                    </span>
                  </div>
                </div>

                {/* Output */}
                <div className="flex gap-2 text-sm">
                  <span className="font-bold text-gray-500 min-w-[60px]">
                    Output:
                  </span>
                  <span className="text-green-400 bg-green-500/5 px-1 rounded">
                    {example.output}
                  </span>
                </div>

                {/* Explanation */}
                {example.explanation && (
                  <div className="flex gap-2 text-sm">
                    <span className="font-bold text-gray-500 min-w-[60px]">
                      Explanation:
                    </span>
                    <span className="text-gray-400 italic">
                      {example.explanation}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ---------- CONSTRAINTS ---------- */}
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <AlertCircle size={18} className="text-yellow-500" />
          Constraints
        </h3>

        <ul className="list-disc pl-5 text-gray-400 space-y-1 mb-8">
          {!problem.constraints || problem.constraints.length === 0 ? (
            <span className="text-gray-500 italic">
              No Constraints
            </span>
          ) : (
            problem.constraints.map((constraint, idx) => (
              <li key={idx} className="text-sm">
                <code className="text-gray-300">
                  {constraint}
                </code>
              </li>
            ))
          )}
        </ul>
      </div>
    </>
  );
};

export default ProblemContent;
