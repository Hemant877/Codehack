import { useEffect, useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { CheckCircle } from "lucide-react";

const codePart1 = `int binarySearch(vector<int>& arr, int target) {
    int left = 0, right = arr.size() - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;
`;

const codePart2 = `        if (arr[mid] == target)
            return mid;
        else if (arr[mid] < target)
            left = mid + 1;
        else
            right = mid - 1;
    }

    return -1;
}`;

export default function CodeEditorMock() {
  const [displayedCode, setDisplayedCode] = useState("");
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(false);

  function handleRun() {
    setDisplayedCode("");  
    setIndex(0);            
    setRun(true);           
  }

  useEffect(() => {
    if (!run) return;                 
    if (index >= codePart2.length) return;

    const timeout = setTimeout(() => {
      setDisplayedCode(codePart2.slice(0, index + 1));
      setIndex((prev) => prev + 1);
    }, 50);

    return () => clearTimeout(timeout);
  }, [index, run]);

  const typingFinished = run && index >= codePart2.length;

  return (
    <div className="relative rounded-box overflow-hidden shadow-xl border border-slate-800 ">
      
      {/* Editor Header */}
      <div className="flex items-center gap-2 bg-slate-800 px-4 py-2">
        <span className="w-3 h-3 rounded-full bg-red-500" />
        <span className="w-3 h-3 rounded-full bg-yellow-400" />
        <span className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-3 text-xs text-slate-400">
          binary_search.cpp
        </span>
      </div>

      {/* Code Area */}
      <div className="pb-14">
        <SyntaxHighlighter
          language="cpp"
          style={oneDark}
          showLineNumbers
          customStyle={{
            margin: 0,
            background: "transparent",
            padding: "1.25rem",
            fontSize: "0.875rem",
          }}
        >
          {codePart1 + displayedCode}
        </SyntaxHighlighter>
      </div>

      {/* Result Status */}
      {typingFinished && (
        <div className="absolute bottom-14 right-3 bg-slate-900 border border-green-400 rounded-box p-2 text-green-300 text-sm">
          <div className="flex items-center gap-1">
            <CheckCircle size={16} />
            <span>Accepted</span>
          </div>
          <span>Runtime: 96ms (Beats 98%)</span>
        </div>
      )}

      {/* Run Button Bar */}
      <div className="absolute bottom-0 left-0 px-4 py-3 flex justify-end">
        <button
          onClick={handleRun}
          disabled={run && !typingFinished}
          className="bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 text-white font-semibold px-5 py-2 rounded-lg transition"
        >
          {run && !typingFinished ? "Running..." : "Run"}
        </button>
      </div>
    </div>
  );
}


  //  <section className="py-20 px-6">
  //         <div className="max-w-5xl mx-auto bg-gradient-to-r from-indigo-900 to-slate-900 rounded-3xl p-10 md:p-16 text-center border border-indigo-500/30 shadow-2xl relative overflow-hidden">
  //            {/* Decorative circles */}
  //            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
  //            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

  //            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-10">Ready to start your journey?</h2>
  //            <p className="text-slate-300 mb-10 text-lg max-w-2xl mx-auto relative z-10">
  //              Join thousands of developers solving problems daily. Create your free account and start coding today.
  //            </p>
  //            <Link
  //               to="/signup"
  //               className="relative z-10 inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-900 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-colors shadow-lg"
  //             >
  //               Create Free Account
  //               <ArrowRight className="w-5 h-5" />
  //             </Link>
  //         </div>
  //       </section>