import React from 'react';
import {Link} from 'react-router'
import { Terminal } from 'lucide-react';

const Logo = () => {
  return (
    <>
    <Link to="/">
    <div className="flex items-center gap-5 group cursor-pointer select-none ml-10">
      <div className="relative">
        {/* Premium Gradient Glow - Indigo to Fuchsia for a high-end tech feel */}
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 rounded-xl blur opacity-30 group-hover:opacity-75 transition-opacity duration-500"></div>
        
        {/* Main Logo Container - Dark Terminal Window look */}
        <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden group-hover:border-indigo-500/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
           
           {/* Internal Gradient Shine */}
           <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
           
           {/* Terminal Window Header Decoration */}
           <div className="absolute top-0 w-full h-3.5 bg-slate-900 border-b border-slate-800 flex items-center px-2 gap-1.5">
             <div className="w-1.5 h-1.5 rounded-full bg-rose-500/80"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-amber-500/80"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/80"></div>
           </div>

           {/* Terminal Icon */}
           <div className="pt-2 relative z-10">
             <Terminal size={20} className="text-indigo-400 group-hover:text-fuchsia-400 transition-colors duration-300" strokeWidth={3} />
           </div>
        </div>
      </div>
      
      {/* Brand Text */}
        <span className="text-2xl font-bold tracking-tight text-white">
        Code<span className='text-blue-300'>hack</span>
      </span>
    </div>
    </Link>
      </>
  );
};

export default Logo