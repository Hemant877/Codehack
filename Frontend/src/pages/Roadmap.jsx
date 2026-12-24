import { useState } from "react";
import { ArrowRight, BookOpen, Check, Code2, ExternalLink, Layers3, Route, Sparkles } from "lucide-react";
import Header from "../components/Header";

const roadmapStages = [
  {
    title: "Start with the fundamentals",
    duration: "Weeks 1-2",
    description: "Build fluency with complexity analysis and the building blocks used everywhere.",
    topics: ["Time and space complexity", "Arrays and strings", "Hash maps and sets", "Two pointers and sliding windows"],
  },
  {
    title: "Master linear data structures",
    duration: "Weeks 3-4",
    description: "Learn how data is organized and how to choose the right structure for a problem.",
    topics: ["Linked lists", "Stacks and queues", "Binary search", "Sorting fundamentals"],
  },
  {
    title: "Explore trees and heaps",
    duration: "Weeks 5-6",
    description: "Practice traversals and use hierarchical structures to solve search problems.",
    topics: ["Binary trees and traversals", "Binary search trees", "Heaps and priority queues", "Tries"],
  },
  {
    title: "Get comfortable with graphs",
    duration: "Weeks 7-8",
    description: "Model relationships and work through the most common graph algorithms.",
    topics: ["Graph representation", "BFS and DFS", "Topological sorting", "Shortest paths and union-find"],
  },
  {
    title: "Learn problem-solving patterns",
    duration: "Weeks 9-10",
    description: "Turn complex problems into smaller decisions and reusable patterns.",
    topics: ["Backtracking", "Greedy algorithms", "Dynamic programming", "Intervals and monotonic stacks"],
  },
  {
    title: "Review and interview practice",
    duration: "Weeks 11-12",
    description: "Bring it together with timed practice, review, and clear explanations.",
    topics: ["Mixed-topic practice", "Revisit missed problems", "Mock interviews", "Explain your approach out loud"],
  },
];

const learningPaths = [
  { title: "AI & Machine Learning", category: "Artificial intelligence", icon: Sparkles, accent: "text-violet-300", border: "hover:border-violet-400/50", Link: "https://youtube.com/playlist?list=PLW4OpyGE0RdY&si=IMYCg15MXIPt5HCa"},
  { title: "Forward Deployed Engineering", category: "Applied engineering", icon: Route, accent: "text-cyan-300", border: "hover:border-cyan-400/50" ,Link:"https://youtube.com/playlist?list=PLWSlr9idVBc0&si=T-z7SVHBTY_BVQFK"},
  { title: "Spring Boot", category: "Backend development", icon: Layers3, accent: "text-emerald-300", border: "hover:border-emerald-400/50" ,Link:"https://youtube.com/playlist?list=PLEYgx5hMdopw&si=5DNIQ8NqN-hsT6bx"},
  { title: "Java", category: "Programming language", icon: Code2, accent: "text-orange-300", border: "hover:border-orange-400/50", Link: "https://youtu.be/LBqE4YOvhyc?si=PQUwsG-cUMKD49tC" },
  { title: "Data Structures and Algorithms", category: "Programming", icon: BookOpen, accent: "text-blue-300", border: "hover:border-blue-400/50", Link: "https://youtube.com/playlist?list=PLqM7alHXFySGwOTADxwHrgH8m_XpgrB-k&si=ZKelRMCm_yJFIr6N" },
  {title:"GenAI and Agentic AI", category:"Artificial Intelligence", icon: Sparkles, accent: "text-violet-300", border: "hover:border-violet-400/50", Link:"https://youtube.com/playlist?list=PLaldQ9PzZd9oXR4PMGR4pr_DX4wFHkFwR&si=H6Fgu7-wqq91fnjS"}
];

function Roadmap() {
  const [completedTopics, setCompletedTopics] = useState(() => new Set());
  const [selectedPath, setSelectedPath] = useState(learningPaths[0].title);
  const topicCount = roadmapStages.reduce((total, stage) => total + stage.topics.length, 0);
  const progress = Math.round((completedTopics.size / topicCount) * 100);

  const toggleTopic = (topic) => {
    setCompletedTopics((current) => {
      const next = new Set(current);
      if (next.has(topic)) {
        next.delete(topic);
      } else {
        next.add(topic);
      }
      return next;
    });
  };

  const activePath = learningPaths.find((path) => path.title === selectedPath);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-950 px-5 py-12 text-slate-100 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 px-6 py-10 sm:px-10 sm:py-14">
            <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />
            <div className="relative max-w-3xl">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-200">
                <Route className="h-4 w-4" /> Your learning plan
              </span>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Build your DSA <span className="text-indigo-300">foundation.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                A practical 12-week path from core data structures to interview-ready problem solving. Learn a pattern, solve problems, and check off each topic as you go.
              </p>
              <a href="#dsa-roadmap" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400">
                Explore the roadmap <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </section>

          <section id="dsa-roadmap" className="scroll-mt-8 py-14">
            <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">Data structures & algorithms</p>
                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Your 12-week roadmap</h2>
              </div>
              <div className="w-full rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:w-64">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-300">Topics completed</span>
                  <span className="font-semibold text-white">{completedTopics.size}/{topicCount}</span>
                </div>
                <div
                  className="h-2 overflow-hidden rounded-full bg-slate-800"
                  role="progressbar"
                  aria-label="DSA roadmap progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                >
                  <div className="h-full rounded-full bg-indigo-400 transition-all" style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {roadmapStages.map((stage, index) => (
                <article key={stage.title} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-400/10 font-bold text-indigo-300">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 className="text-lg font-semibold text-white">{stage.title}</h3>
                        <span className="rounded-full bg-slate-800 px-2.5 py-1 text-xs text-slate-300">{stage.duration}</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{stage.description}</p>
                      <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {stage.topics.map((topic) => {
                          const isComplete = completedTopics.has(topic);
                          return (
                            <label key={topic} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-800/80 bg-slate-950/50 px-3 py-3 text-sm text-slate-300 transition hover:border-indigo-400/30">
                              <input
                                type="checkbox"
                                checked={isComplete}
                                onChange={() => toggleTopic(topic)}
                                className="peer sr-only"
                              />
                              <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${isComplete ? "border-indigo-400 bg-indigo-400 text-slate-950" : "border-slate-600 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-300"}`}>
                                {isComplete && <Check className="h-3.5 w-3.5" />}
                              </span>
                              <span className={isComplete ? "text-slate-500 line-through" : ""}>{topic}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="border-t border-slate-800 py-12">
            <div className="mb-7">
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">More ways to grow</p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Choose a learning path</h2>
              <p className="mt-2 max-w-2xl text-slate-400">Pick a subject to explore. Share your playlist links and these cards can take learners straight to your curated lessons.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {learningPaths.map((path) => {
                const Icon = path.icon;
                const isSelected = path.title === selectedPath;
                return (
                  <button
                    key={path.title}
                    type="button"
                    onClick={() => setSelectedPath(path.title)}
                    aria-pressed={isSelected}
                    className={`rounded-2xl border bg-slate-900/70 p-5 text-left transition ${path.border} ${isSelected ? "border-indigo-400/60 ring-1 ring-indigo-400/30" : "border-slate-800"}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800 ${path.accent}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      {isSelected && <span className="rounded-full bg-indigo-400/10 px-2.5 py-1 text-xs font-medium text-indigo-200">Selected</span>}
                    </div>
                    <h3 className="mt-5 font-semibold text-white">{path.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{path.category}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500">
                      <a href={path.Link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </span>
                  </button>
                );
              })}
            </div>
            {activePath && (
              <p className="mt-5 text-sm text-slate-400" aria-live="polite">
                <span className="font-medium text-slate-200">{activePath.title}</span> selected. Its playlist link will appear here once you share it.
              </p>
            )}
          </section>
        </div>
      </main>
    </>
  );
}

export default Roadmap;
