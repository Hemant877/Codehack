import { useSelector } from "react-redux";
import Header from "../components/Header";
import { User, Calendar, Award, CheckCircle, Code2, ExternalLink } from "lucide-react";
import Adminpage from "./Adminpage"

const Profile = () => {
  const { isAuthenticated, user, Loading } = useSelector((state) => state.auth);

  // Loading State
  if (Loading || !user) {
    return (
      <div className="h-screen bg-slate-950 flex items-center justify-center text-white">
        Loading Profile...
      </div>
    );
  }

  // Mock data calculations (Replace with your actual logic)
  const totalSolved = user.problemSolved?.length || 0;
  const categories = [
    { label: "Easy", count: 45, total: 100, color: "bg-emerald-500" },
    { label: "Medium", count: 20, total: 100, color: "bg-yellow-500" },
    { label: "Hard", count: 5, total: 100, color: "bg-red-500" },
  ];
console.log(user)
  if(user.role=="admin"){
    console.log("hii");
    return(
        <>
        <Adminpage></Adminpage>
        </>
    )
  }
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: USER INFO */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl">
              <div className="flex flex-col items-center text-center">
                <div className="w-32 h-32 bg-indigo-600 rounded-full flex items-center justify-center mb-4 ring-4 ring-indigo-500/20">
                  <User className="text-white w-16 h-16" />
                </div>
                <h2 className="text-2xl font-bold text-white">{user.firstName} {user.lastName || ""}</h2>
                <p className="text-slate-400 text-sm">@{user.username || user.firstName?.toLowerCase()}</p>
                
                <div className="flex items-center mt-4 text-slate-400 text-sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Joined {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </div>
                
                <button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-lg font-medium transition">
                  Edit Profile
                </button>
              </div>

              <div className="mt-8 border-t border-slate-800 pt-6">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {["React", "Node.js", "C++", "Python"].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-slate-800 rounded-full text-xs font-medium text-indigo-400">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: STATS & PROGRESS */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* STAT CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex items-center space-x-4">
                <div className="p-3 bg-emerald-500/10 rounded-xl"><CheckCircle className="text-emerald-500" /></div>
                <div>
                  <p className="text-slate-400 text-sm">Solved</p>
                  <p className="text-2xl font-bold text-white">{totalSolved}</p>
                </div>
              </div>
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex items-center space-x-4">
                <div className="p-3 bg-indigo-500/10 rounded-xl"><Award className="text-indigo-500" /></div>
                <div>
                  <p className="text-slate-400 text-sm">Global Rank</p>
                  <p className="text-2xl font-bold text-white">#1,245</p>
                </div>
              </div>
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex items-center space-x-4">
                <div className="p-3 bg-yellow-500/10 rounded-xl"><Code2 className="text-yellow-500" /></div>
                <div>
                  <p className="text-slate-400 text-sm">Points</p>
                  <p className="text-2xl font-bold text-white">2,450</p>
                </div>
              </div>
            </div>

            {/* DIFFICULTY BREAKDOWN */}
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
              <h3 className="text-xl font-bold text-white mb-6">Difficulty Breakdown</h3>
              <div className="space-y-6">
                {categories.map((cat) => (
                  <div key={cat.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-400">{cat.label}</span>
                      <span className="text-white font-medium">{cat.count} / {cat.total}</span>
                    </div>
                    <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
                      <div 
                        className={`${cat.color} h-full transition-all duration-500`} 
                        style={{ width: `${(cat.count / cat.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RECENT PROBLEMS TABLE */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
              <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">Recent Submissions</h3>
                <button className="text-indigo-400 text-sm hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase">
                    <tr>
                      <th className="px-6 py-4">Problem Name</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Language</th>
                      <th className="px-6 py-4 text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {user.problemSolved && user.problemSolved.length > 0 ? (
                      user.problemSolved.map((item, index) => (
                        <tr key={index} className="hover:bg-slate-800/30 transition">
                          <td className="px-6 py-4 font-medium text-white flex items-center">
                            {item.title || "Two Sum Problem"}
                            <ExternalLink className="w-3 h-3 ml-2 text-slate-500" />
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-xs rounded-md">Accepted</span>
                          </td>
                          <td className="px-6 py-4 text-slate-400 text-sm">JavaScript</td>
                          <td className="px-6 py-4 text-right text-slate-400 text-sm">
                            {new Date().toLocaleDateString()}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="px-6 py-10 text-center text-slate-500">
                          No problems solved yet. Time to start coding!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;