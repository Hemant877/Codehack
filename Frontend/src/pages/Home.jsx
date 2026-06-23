import {Link,Navigate} from "react-router";
import Header from "../components/Header";
import { ArrowRight, Brain, Zap, Users, Trophy, CheckCircle2, Code2,Cpu ,ClipboardList,Globe,Bot,Code,Github, Twitter, Linkedin} from 'lucide-react';
import CodeEditorMock from "../components/readCodeEditor";
import { useEffect,useState } from "react";
import { useDispatch,useSelector } from "react-redux";

function Home(){
  const Message="Art of Coding..."
  const Message2="Codehack"
  const [displayed,setdisplayed]=useState("");
  const [index,setindex]=useState(0);
  const [i,setI]=useState(0);
  const [message,setmessage]=useState("");
  const {isAuthenticated,user,loading}=useSelector((state)=>state.auth);
useEffect(() => {
  if (index >= Message.length) return;

  const timeout = setTimeout(() => {
    setdisplayed(Message.slice(0, index + 1));
    setindex((prev) => prev + 1);
  }, 20);

  return () => clearTimeout(timeout);
}, [index]);

useEffect(() => {
  if (i >= Message2.length) return;

  const timeout = setTimeout(() => {
    setmessage(Message2.slice(0, i + 1));
    setI((prev) => prev + 1);
  },5);

  return () => clearTimeout(timeout);
}, [i]);

 if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner text-indigo-500 loading-lg"></span>
      </div>
    );
  }
    return(
        <>
        {/* Header content */}
        <Header></Header>
<main className="w-full min-h-screen bg-slate-950 text-white px-8 py-16">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
    
    {/* Left Content */}
    <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-6 hover:border-cyan-600 transition duration-200">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Now with AI Integration
    </div>
      <h1 className="text-7xl font-bold leading-tight">
        Master the  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                {displayed}
        </span>
      </h1>

      <p className="mt-6 text-lg text-slate-300">
        Practice real-world coding problems, prepare for interviews, and
        level up your programming skills. One step Behind our Success let's Code.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Link
                to="/problems"
                className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-lg transition-all duration-200 shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] flex items-center justify-center gap-2 group hover:-translate-y-1"
              >
                Start Solving
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/roadmap"
                className="px-5 py-3 bg-slate-900 border border-slate-700 hover:border-indigo-500/50 text-slate-300 hover:text-white rounded-xl font-bold text-lg transition-all duration-200 flex items-center justify-center backdrop-blur-md transform hover:-translate-y-1 "
              >
                View Roadmap
              </Link>
      </div>



    </div>

    {/* Right Content editor part only for UI purpose*/}
    <CodeEditorMock></CodeEditorMock>
  </div>
  
  {/* Another-content */}
 <section className="border-y border-slate-800 bg-slate-900/30 backdrop-blur-sm mt-16">
          <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Active Users', value: '10k+', icon: Users },
              { label: 'Problems Solved', value: '500k+', icon: CheckCircle2 },
              { label: 'Contests Held', value: '120+', icon: Trophy },
              { label: 'AI Hints Given', value: '1M+', icon: Brain },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center gap-2 group cursor-default">
                <stat.icon className="w-6 h-6 text-indigo-500 mb-2 group-hover:scale-130 transition-transform" />
                <span className="text-3xl font-bold text-white tracking-tight">{stat.value}</span>
                <span className="text-sm font-medium text-slate-400 uppercase tracking-wide">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

          {/* --- Features Grid --- */}

        <section className="py-24 px-6 bg-slate-950 relative">
           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950"></div>
           
           <div className="max-w-7xl mx-auto relative z-10">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Choose <span className="text-indigo-400">{message}</span>?</h2>
                <p className="text-slate-400 text-lg">We provide the tools you need to go from beginner to system architect.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Feature 1 */}
                <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800 hover:-translate-y-2
transition-all duration-300
hover:border-indigo-500/50
hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.4)]
 group">
                  <div className="w-12 h-12 rounded-lg bg-indigo-500/20 flex items-center justify-center mb-6 group-hover:bg-indigo-500/30 transition-colors">
                    <Brain className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-slate-100">AI-Powered Hints</h3>
                  <p className="text-slate-400 leading-relaxed">
                    Stuck on a dynamic programming problem? Our Gemini-powered AI provides contextual hints without giving away the full solution.
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800 hover:scale-[1.03]
transition-all duration-300
hover:border-pink-500/50
hover:shadow-[0_0_50px_-12px_rgba(236,72,153,0.55)]
 group">
                  <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-6 group-hover:bg-cyan-500/30 transition-colors">
                    <Zap className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-slate-100">Instant Execution</h3>
                  <p className="text-slate-400 leading-relaxed">
                    Run your code in isolated sandboxes with sub-second latency. We support C++, Python, Java, JavaScript, and Rust.
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800 hover:-translate-y-1
hover:rotate-[0.5deg]
transition-all duration-300
hover:border-emerald-500/50
hover:shadow-[0_15px_50px_-15px_rgba(16,185,129,0.45)]
 group">
                  <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-6 group-hover:bg-purple-500/30 transition-colors">
                    <Code2 className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-slate-100">Interview Roadmaps</h3>
                  <p className="text-slate-400 leading-relaxed">
                    Curated paths for FAANG interview preparation. Track your progress across data structures, algorithms, and system design.
                  </p>
                </div>
                {/* Features 4 */}
                <div className="group relative bg-slate-900/50 p-8 rounded-2xl border border-slate-800 hover:-translate-y-2 transition-all hover:border-pink-500/50 hover:shadow-[0_0_40px_-10px_rgba(236,72,153,0.4)]">
  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-pink-500/10 to-transparent" />

  <div className="relative z-10">
    <div className="w-12 h-12 rounded-lg bg-pink-500/20 flex items-center justify-center mb-6 group-hover:bg-pink-500/30">
      <ClipboardList className="w-6 h-6 text-pink-400" />
    </div>
    <h3 className="text-xl font-bold mb-3 text-slate-100">Real Interview Questions</h3>
    <p className="text-slate-400">
      Problems asked by FAANG & top startups, tagged by frequency and difficulty.
    </p>
  </div>
  </div>
   {/* features 5 */}
   <div className="group relative bg-slate-900/50 p-8 rounded-2xl border border-slate-800 
  hover:-translate-y-2 transition-all 
  hover:border-emerald-500/50 
  hover:shadow-[0_0_40px_-10px_rgba(16,185,129,0.4)]">

  {/* Gradient Glow */}
  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 
    transition-opacity bg-gradient-to-br from-emerald-500/10 to-transparent" />

  <div className="relative z-10">
    {/* Icon */}
    <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-6 
      group-hover:bg-emerald-500/30 transition-colors">
      <Globe className="w-6 h-6 text-emerald-400" />
    </div>

    {/* Title */}
    <h3 className="text-xl font-bold mb-3 text-slate-100">
      Real-World Engineering Problems
    </h3>

    {/* Description */}
    <p className="text-slate-400 leading-relaxed">
      Solve practical challenges inspired by real products—rate limiters,
      feeds, schedulers, caches, and distributed systems.
    </p>
  </div>
  </div>
  {/* features 6 */}
<div className="group relative bg-slate-900/50 p-8 rounded-2xl border border-slate-800 
  hover:-translate-y-2 transition-all 
  hover:border-indigo-500/50 
  hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.4)]">

  {/* Gradient Glow */}
  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 
    transition-opacity bg-gradient-to-br from-indigo-500/10 to-transparent" />

  <div className="relative z-10">
    {/* Icon */}
    <div className="w-12 h-12 rounded-lg bg-indigo-500/20 flex items-center justify-center mb-6 
      group-hover:bg-indigo-500/30 transition-colors">
      <Bot className="w-6 h-6 text-indigo-400" />
    </div>

    {/* Title */}
    <h3 className="text-xl font-bold mb-3 text-slate-100">
      AI-Powered Mock Interviews
    </h3>

    {/* Description */}
    <p className="text-slate-400 leading-relaxed">
      Practice real interview scenarios with AI interviewers that adapt to your
      answers and provide instant, actionable feedback.
    </p>
  </div>
</div>


  

              </div>
           </div>
        </section>

        {/* for creating  option */}
     <section className="py-24 px-6 relative">
  <div className="relative max-w-6xl mx-auto rounded-3xl p-[1.5px] 
    bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 
    animate-gradient-x">

    {/* Inner Card */}
    <div className="relative bg-slate-950 rounded-3xl p-10 md:p-16 text-center overflow-hidden">

      {/* Floating Gradients */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 animate-pulse" />

      {/* Subtle Grid Texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Content */}
      <div className="relative z-10">
        <span className="inline-block mb-4 px-4 py-1.5 rounded-full text-sm font-semibold 
          bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
          Start Coding Today
        </span>

        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
          Ready to build your <span className="text-indigo-400">future</span>?
        </h2>

        <p className="text-slate-300 mb-10 text-lg max-w-2xl mx-auto">
          Join thousands of developers mastering data structures, system design,
          and real-world engineering problems.
        </p>

        {/* CTA Button */}
        { isAuthenticated ?
        <Link
          to="/problems"
          className="group relative inline-flex items-center gap-2 px-10 py-5 
            rounded-xl font-bold text-lg text-indigo-900 bg-white
            hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(99,102,241,0.6)]
            transition-all duration-300 overflow-hidden"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-indigo-100 via-white to-indigo-100 
            opacity-0 group-hover:opacity-100 transition-opacity" />

          <span className="relative z-10">Start Solving Problem</span>
          <ArrowRight className="relative z-10 w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Link>:<Link
          to="/signup"
          className="group relative inline-flex items-center gap-2 px-10 py-5 
            rounded-xl font-bold text-lg text-indigo-900 bg-white
            hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(99,102,241,0.6)]
            transition-all duration-300 overflow-hidden"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-indigo-100 via-white to-indigo-100 
            opacity-0 group-hover:opacity-100 transition-opacity" />

          <span className="relative z-10">Create Free Account</span>
          <ArrowRight className="relative z-10 w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Link>
        }

        {/* Trust Line */}
       <p className="mt-6 flex items-center justify-center gap-2 text-md text-slate-400">
        <Zap className="w-4 h-4 text-indigo-400" />
        Start Now or Never
        </p>

      </div>
    </div>
  </div>
</section>
{/* Footer-part code */}
<footer className="relative bg-slate-950 border-t border-slate-800 px-6 pt-16 pb-10 overflow-hidden">

  {/* Subtle Top Gradient */}
  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

  {/* Ambient Glow */}
  <div className="absolute -top-32 left-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl -translate-x-1/2" />

  <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

    {/* Brand */}
    <div>
      <div className="flex items-center gap-3 mb-4 group">
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-600/40 rounded-xl blur opacity-0 group-hover:opacity-100 transition" />
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center relative z-10">
            <Code className="w-5 h-5 text-white" />
          </div>
        </div>
        <span className="text-2xl font-bold text-white tracking-tight">
          Code<span className="text-indigo-400">hack</span>
        </span>
      </div>

      <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
        Codehack is the ultimate platform for mastering algorithms, system design,
        and cracking top tech interviews.
      </p>

      {/* Social Icons */}
      <div className="flex items-center gap-4 mt-6">
        {[
          { icon: Github, href: "#" },
          { icon: Twitter, href: "#" },
          { icon: Linkedin, href: "#" },
        ].map(({ icon: Icon, href }, i) => (
          <a
            key={i}
            href={href}
            className="text-slate-400 hover:text-indigo-400 transition"
          >
            <Icon className="w-5 h-5" />
          </a>
        ))}
      </div>
    </div>

    {/* Platform */}
    <div>
      <h4 className="font-semibold text-white mb-4">Platform</h4>
      <ul className="space-y-3 text-sm text-slate-400">
        {["Problems", "Contests", "AI Interviews", "Roadmaps"].map(item => (
          <li key={item}>
            <Link to={`/${item.toLowerCase().replace(" ", "")}`}
              className="hover:text-indigo-400 transition">
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </div>

    {/* Resources */}
    <div>
      <h4 className="font-semibold text-white mb-4">Resources</h4>
      <ul className="space-y-3 text-sm text-slate-400">
        {["Blog", "Documentation", "Community", "Changelog"].map(item => (
          <li key={item}>
            <Link to={`/${item.toLowerCase()}`}
              className="hover:text-indigo-400 transition">
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </div>

    {/* Legal */}
    <div>
      <h4 className="font-semibold text-white mb-4">Legal</h4>
      <ul className="space-y-3 text-sm text-slate-400">
        <li><Link to="/privacy" className="hover:text-indigo-400">Privacy Policy</Link></li>
        <li><Link to="/terms" className="hover:text-indigo-400">Terms of Service</Link></li>
        <li><Link to="/cookies" className="hover:text-indigo-400">Cookie Policy</Link></li>
      </ul>
    </div>
  </div>

  {/* Bottom Row */}
  <div className="relative max-w-7xl mx-auto mt-14 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
    <span>© {new Date().getFullYear()} Codehack. All rights reserved.</span>
  </div>
</footer>


        
</main>

        </>
    )
}

export default Home