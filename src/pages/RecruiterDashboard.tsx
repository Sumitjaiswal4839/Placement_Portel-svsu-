import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Building, LogOut, Briefcase, Users, PlusSquare, 
  Calendar, CheckCircle, Search, Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RecruiterDashboard() {
  const { userProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('drives');
  const [isSidenavOpen, setIsSidenavOpen] = useState(true);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (e) {
      console.error(e);
    }
  };

  const navItems = [
    { id: 'drives', icon: <Briefcase className="w-5 h-5"/>, label: 'My Placement Drives' },
    { id: 'candidates', icon: <Users className="w-5 h-5"/>, label: 'Candidate Pipeline' },
    { id: 'schedule', icon: <Calendar className="w-5 h-5"/>, label: 'Interviews & Schedule' },
  ];

  return (
    <div className="flex h-screen bg-[#05080a] text-gray-200 font-['Outfit'] overflow-hidden">
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-[#0a0f18] border-r border-white/5 transition-transform duration-300 lg:static lg:translate-x-0 ${isSidenavOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full text-left">
          <div className="p-8 pb-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white leading-tight">Partner<span className="text-blue-400">Portal</span></h2>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{userProfile?.companyName || 'Recruiter'}</p>
            </div>
          </div>
          
          <div className="px-6 py-4">
            <div className="w-full bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex flex-col items-center justify-center text-center">
              <p className="text-xs font-black text-blue-400 uppercase tracking-widest mb-1">Company Status</p>
              <div className="flex items-center gap-2 text-white font-bold"><CheckCircle className="w-4 h-4 text-emerald-500" /> Verified Partner</div>
            </div>
          </div>

          <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
            {navItems.map(item => (
              <button 
                key={item.id} 
                onClick={() => { setActiveTab(item.id); setIsSidenavOpen(false); }} 
                className={`w-full flex items-center gap-3 px-4 py-4 rounded-xl font-bold transition-all text-sm ${activeTab === item.id ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-white/5">
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-gray-400 hover:text-rose-500 hover:bg-rose-500/10 transition-all text-sm">
              <LogOut className="w-5 h-5"/> Logout
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-gradient-to-br from-[#05080a] to-[#0a0f18]">
        <div className="flex-1 overflow-y-auto p-8 lg:p-12">
          {activeTab === 'drives' && (
            <div className="animate-in slide-in-from-right duration-500 text-left">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
                <div>
                  <h2 className="text-3xl font-black text-white mb-2">My Placement Drives</h2>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest italic font-medium leading-relaxed">Manage your ongoing hiring campaigns and jobs.</p>
                </div>
                <button className="px-6 py-3 bg-blue-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-lg flex items-center gap-2">
                  <PlusSquare className="w-4 h-4" /> Create New Drive
                </button>
              </div>

              <div className="grid gap-6">
                {[
                  { id: 1, role: 'Frontend Engineer Intern', type: 'Internship', candidates: 145, status: 'Active' },
                  { id: 2, role: 'Full Stack Developer', type: 'Full-Time', candidates: 230, status: 'Active' },
                ].map(drive => (
                  <div key={drive.id} className="p-8 bg-[#0a0f18]/80 backdrop-blur-xl border border-white/5 rounded-[2rem] flex flex-col md:flex-row justify-between items-center group hover:border-blue-500/30 transition-all">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{drive.role}</h3>
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-white/5 text-gray-300 rounded-md text-[10px] font-black uppercase tracking-widest">{drive.type}</span>
                        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-md text-[10px] font-black uppercase tracking-widest flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> {drive.status}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-8 mt-6 md:mt-0">
                      <div className="text-center">
                        <p className="text-3xl font-black text-white">{drive.candidates}</p>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Total Applicants</p>
                      </div>
                      <button onClick={() => setActiveTab('candidates')} className="px-6 py-4 bg-blue-500/10 text-blue-400 font-black rounded-xl text-xs uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all">
                        View Pipeline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'candidates' && (
            <div className="animate-in slide-in-from-right duration-500 text-left h-full flex flex-col">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6 shrink-0">
                <div>
                  <h2 className="text-3xl font-black text-white mb-2">Candidate Pipeline</h2>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest italic font-medium leading-relaxed">Review matched and eligible students.</p>
                </div>
                <div className="flex gap-4">
                  <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input type="text" placeholder="Search students..." className="bg-black/20 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-xs text-white focus:border-blue-500 outline-none w-64" />
                  </div>
                  <button className="px-4 py-3 bg-white/5 text-white rounded-xl hover:bg-white/10 transition-all flex items-center gap-2"><Filter className="w-4 h-4" /></button>
                </div>
              </div>

              <div className="flex-1 overflow-x-auto pb-4">
                <div className="flex gap-6 min-w-max h-full">
                  {/* Kanban Columns */}
                  {[
                    { title: 'Applied (145)', color: 'gray' },
                    { title: 'Aptitude Test (40)', color: 'blue' },
                    { title: 'Technical Interview (15)', color: 'purple' },
                    { title: 'HR Round (8)', color: 'amber' },
                    { title: 'Selected (3)', color: 'emerald' },
                  ].map(col => (
                    <div key={col.title} className="w-80 bg-white/[0.02] border border-white/5 rounded-2xl flex flex-col p-4">
                      <h3 className={`text-xs font-black uppercase tracking-widest mb-4 text-${col.color}-400 flex items-center justify-between`}>
                        {col.title}
                        <span className={`w-2 h-2 rounded-full bg-${col.color}-500`}></span>
                      </h3>
                      <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-2">
                        {/* Mock Student Card */}
                        <div className="p-4 bg-[#0a0f18] border border-white/5 rounded-xl hover:border-white/20 transition-colors cursor-grab active:cursor-grabbing">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white shadow-lg">AS</div>
                              <div>
                                <p className="text-sm font-bold text-white leading-none mb-1">Arjun Singh</p>
                                <p className="text-[10px] text-gray-500 font-medium">B.Tech CS • 2026</p>
                              </div>
                            </div>
                            <div title="Institution Verified" className="text-blue-400"><CheckCircle className="w-4 h-4" /></div>
                          </div>
                          <div className="flex flex-wrap gap-1 mb-4">
                            <span className="px-2 py-0.5 bg-white/5 rounded text-[9px] font-bold text-gray-400">CGPA: 8.9</span>
                            <span className="px-2 py-0.5 bg-white/5 rounded text-[9px] font-bold text-gray-400">React</span>
                            <span className="px-2 py-0.5 bg-white/5 rounded text-[9px] font-bold text-gray-400">Node.js</span>
                          </div>
                          <div className="flex gap-2">
                            <button className="flex-1 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded text-[10px] font-bold transition-all">View Resume</button>
                            <button className="flex-1 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-[10px] font-bold transition-all">Move</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="animate-in slide-in-from-right duration-500 text-left">
              <h2 className="text-3xl font-black text-white mb-10">Interview Schedule</h2>
              <div className="p-10 border border-white/5 rounded-3xl bg-white/[0.02] text-center max-w-lg mx-auto mt-20">
                <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No upcoming interviews</h3>
                <p className="text-sm text-gray-500 mb-6">You haven't scheduled any technical or HR rounds yet. Move candidates to the interview stage to schedule.</p>
                <button onClick={() => setActiveTab('candidates')} className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold text-sm transition-all">Go to Pipeline</button>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
