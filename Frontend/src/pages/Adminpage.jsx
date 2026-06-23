import React, { useState, useEffect } from "react";
import axiosClient from "../utilis/axioclient";
import Header from "../components/Header";
import { Plus, Edit, Trash2, X, Save, Search, Code } from "lucide-react";

const Adminpage = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Form State
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    difficulty: "Easy",
    tags: "",
    inputFormat: "",
    outputFormat: "",
  });

  // Fetch Problems
  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      const res = await axiosClient.get("/problems"); // Adjust endpoint
      setProblems(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching problems", err);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openModal = (problem = null) => {
    if (problem) {
      setEditingId(problem._id);
      setFormData({
        title: problem.title,
        description: problem.description,
        difficulty: problem.difficulty,
        tags: problem.tags.join(", "),
        inputFormat: problem.inputFormat,
        outputFormat: problem.outputFormat,
      });
    } else {
      setEditingId(null);
      setFormData({ title: "", description: "", difficulty: "Easy", tags: "", inputFormat: "", outputFormat: "" });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...formData, tags: formData.tags.split(",").map(t => t.trim()) };

    try {
      if (editingId) {
        await axiosClient.put(`/problems/${editingId}`, payload);
      } else {
        await axiosClient.post("/problems", payload);
      }
      fetchProblems();
      setIsModalOpen(false);
    } catch (err) {
      alert("Error saving problem");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this problem?")) {
      try {
        await axiosClient.delete(`/problems/${id}`);
        fetchProblems();
      } catch (err) {
        alert("Error deleting problem");
      }
    }
  };

  const filteredProblems = problems.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Problem Management</h1>
            <p className="text-slate-400">Create, edit, and manage coding challenges</p>
          </div>
          <button 
            onClick={() => openModal()}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-semibold transition shadow-lg shadow-indigo-500/20"
          >
            <Plus size={20} /> Add New Problem
          </button>
        </div>

        {/* SEARCH & FILTERS */}
        <div className="bg-slate-900 p-4 rounded-xl mb-6 border border-slate-800 flex items-center">
          <Search className="text-slate-500 mr-3" size={20} />
          <input 
            type="text" 
            placeholder="Search problems by title..." 
            className="bg-transparent border-none outline-none w-full text-slate-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* TABLE */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase">
              <tr>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Difficulty</th>
                <th className="px-6 py-4">Tags</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredProblems.map((problem) => (
                <tr key={problem._id} className="hover:bg-slate-800/30 transition">
                  <td className="px-6 py-4 font-medium text-white">{problem.title}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold 
                      ${problem.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-500' : 
                        problem.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-500' : 
                        'bg-red-500/10 text-red-500'}`}>
                      {problem.difficulty}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {problem.tags?.join(", ")}
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button 
                      onClick={() => openModal(problem)}
                      className="p-2 text-indigo-400 hover:bg-indigo-400/10 rounded-lg transition"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(problem._id)}
                      className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* MODAL FORM */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">
                {editingId ? "Edit Problem" : "Create New Problem"}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Problem Title</label>
                <input 
                  name="title" value={formData.title} onChange={handleInputChange} required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="e.g. Reverse a String"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Difficulty</label>
                  <select 
                    name="difficulty" value={formData.difficulty} onChange={handleInputChange}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none"
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Tags (comma separated)</label>
                  <input 
                    name="tags" value={formData.tags} onChange={handleInputChange}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none"
                    placeholder="Array, Math, DP"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Description</label>
                <textarea 
                  name="description" value={formData.description} onChange={handleInputChange} required rows="4"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none"
                  placeholder="Explain the problem logic..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Input Format</label>
                  <textarea name="inputFormat" value={formData.inputFormat} onChange={handleInputChange} rows="2" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Output Format</label>
                  <textarea name="outputFormat" value={formData.outputFormat} onChange={handleInputChange} rows="2" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none" />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <Save size={20} /> {editingId ? "Update Problem" : "Publish Problem"}
                </button>
                <button 
                  type="button" onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Adminpage;