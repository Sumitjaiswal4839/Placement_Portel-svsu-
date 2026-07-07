import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Trophy, GraduationCap, Briefcase, 
  Menu, Bell, LogOut,
  Target, Activity, UserCircle, 
  Lightbulb, FileText, UploadCloud, 
  Sun, Moon, Code2, BookOpen, Zap, BarChart3,
  MessageSquare, Bot, Play, Globe, ExternalLink, X, MessageCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { db } from '../lib/firebase';
import { collection, query, onSnapshot, orderBy, limit } from 'firebase/firestore';
import type { Job, NotificationItem } from '../types';
import ProfileSettings from '../components/ProfileSettings';

export default function StudentPage() {
    const { logout, userProfile } = useAuth();
    const { isDarkMode: darkMode, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSidenavOpen, setIsSidenavOpen] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);
    
    // Dynamic Data States
    const [notifications, setNotifications] = useState<NotificationItem[]>([]);
    const [liveJobs, setLiveJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 1. Listen for Notifications (Broadcasts)
        const qNotify = query(collection(db, "notifications"), orderBy("createdAt", "desc"), limit(10));
        const unsubNotify = onSnapshot(qNotify, (snapshot) => {
            setNotifications(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as NotificationItem)));
        });

        // 2. Listen for Jobs
        const qJobs = query(collection(db, "jobs"), orderBy("createdAt", "desc"), limit(6));
        const unsubJobs = onSnapshot(qJobs, (snapshot) => {
            setLiveJobs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job)));
            setLoading(false);
        });

        return () => { unsubNotify(); unsubJobs(); };
    }, []);

    const handleLogout = async () => {
      try { await logout(); navigate('/'); } catch (e) { console.error(e); }
    };

    const navItems = [
        { id: 'dashboard', icon: <BarChart3 className="w-5 h-5"/>, label: 'SVSU Performance', group: 'Main' },
        { id: 'strategy', icon: <Lightbulb className="w-5 h-5"/>, label: 'Preparation Strategy', group: 'Learning' },
        { id: 'practice', icon: <Code2 className="w-5 h-5"/>, label: 'SVSU Practice Arena', group: 'Learning' },
        { id: 'announcements', icon: <Bell className="w-5 h-5"/>, label: 'Campus News', group: 'Others', badge: notifications.length },
        { id: 'jobs', icon: <Briefcase className="w-5 h-5"/>, label: 'Hiring Drives', group: 'Career' },
        { id: 'resume-ai', icon: <FileText className="w-5 h-5"/>, label: 'AI Resume Scorer', group: 'Career' },
        { id: 'resources', icon: <BookOpen className="w-5 h-5"/>, label: 'SVSU Free Library', group: 'Learning' },
        { id: 'vault', icon: <UploadCloud className="w-5 h-5"/>, label: 'Document Vault', group: 'Others' },
        { id: 'profile', icon: <UserCircle className="w-5 h-5"/>, label: 'Console Settings', group: 'Others' },
    ];

    return (
        <div className={`flex h-screen ${darkMode ? 'bg-[#05080a] text-gray-200' : 'bg-slate-50 text-slate-900'} font-['Outfit'] overflow-hidden transition-colors duration-500`}>
            
            {/* SIDE NAVIGATION */}
            <aside className={`fixed inset-y-0 left-0 z-40 w-72 ${darkMode ? 'bg-gray-950/80 border-white/5' : 'bg-white/95 border-slate-200 shadow-xl'} backdrop-blur-3xl border-r transition-transform duration-300 lg:static lg:translate-x-0 ${isSidenavOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex flex-col h-full text-left">
                    <div className="p-8 pb-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                            <GraduationCap className="w-6 h-6" />
                        </div>
                        <div>
                           <h2 className={`text-xl font-black ${darkMode ? 'text-white' : 'text-slate-900'} leading-tight`}>Student<span className="text-emerald-500">Hub</span></h2>
                           <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest leading-none">V2.0 Console</p>
                        </div>
                    </div>

                    <nav className="flex-1 px-4 py-8 space-y-6 overflow-y-auto">
                        {['Main', 'Learning', 'Career', 'Others'].map(group => (
                          <div key={group}>
                             <h3 className={`px-4 text-[10px] font-black ${darkMode ? 'text-gray-600' : 'text-slate-400'} uppercase tracking-widest mb-3`}>{group}</h3>
                             <div className="space-y-1">
                                {navItems.filter(i => i.group === group).map(item => (
                                  <button
                                    key={item.id}
                                    onClick={() => { setActiveTab(item.id); setIsSidenavOpen(false); }}
                                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all text-sm ${activeTab === item.id ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' : (darkMode ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-100')}`}
                                  >
                                    <div className="flex items-center gap-3">
                                      {item.icon}
                                      {item.label}
                                    </div>
                                    {(item.badge || 0) > 0 && <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-black animate-pulse">{item.badge}</span>}
                                  </button>
                                ))}
                             </div>
                          </div>
                        ))}
                    </nav>

                    <div className={`p-6 border-t mx-2 mb-2 rounded-2xl ${darkMode ? 'border-white/5 bg-gray-900/50' : 'border-slate-100 bg-slate-50'}`}>
                        <div className="flex items-center gap-4 mb-6">
                           <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 font-black italic">{userProfile?.name?.charAt(0) || 'S'}</div>
                           <div className="overflow-hidden">
                               <p className={`text-sm font-bold truncate capitalize ${darkMode ? 'text-white' : 'text-slate-900'}`}>{userProfile?.name?.split(' ')[0] || 'Student'}</p>
                               <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest">SVSU PRIME ACCESS</p>
                           </div>
                        </div>
                        <button onClick={handleLogout} className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${darkMode ? 'bg-white/5 text-gray-500 hover:text-rose-400' : 'bg-white border border-slate-200 text-slate-600 hover:text-rose-500 hover:bg-rose-50'}`}>
                           <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                    </div>
                </div>
            </aside>

            {/* MAIN CONTENT AREA */}
            <main className={`flex-1 flex flex-col min-w-0 ${darkMode ? 'bg-[#060a10]' : 'bg-slate-50'}`}>
                
                <header className={`h-20 backdrop-blur-md border-b flex items-center justify-between px-8 z-10 text-left ${darkMode ? 'bg-gray-950/20 border-white/5' : 'bg-white/80 border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center gap-4">
                        <button onClick={() => setIsSidenavOpen(true)} className={`lg:hidden p-2 rounded-lg ${darkMode ? 'bg-white/5 text-white' : 'bg-slate-100 text-slate-700'}`}>
                           <Menu className="w-6 h-6" />
                        </button>
                        <h1 className={`text-xl font-black capitalize ${darkMode ? 'text-white' : 'text-slate-900'}`}>{activeTab.replace('-', ' ')}</h1>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <div className={`hidden md:flex items-center gap-3 px-4 py-2 rounded-xl border ${darkMode ? 'bg-white/5 border-white/5 text-gray-400' : 'bg-white border-slate-200 text-slate-600 shadow-sm'}`}>
                           <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
                           <span className="text-[10px] font-black uppercase tracking-widest">14 Day Streak</span>
                        </div>
                        <button onClick={toggleTheme} className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${darkMode ? 'bg-white/5 border-white/10 text-white hover:text-emerald-400' : 'bg-white border-slate-200 text-slate-700 hover:text-emerald-600 hover:bg-slate-50 shadow-sm'}`}>
                            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center relative transition-colors cursor-pointer ${darkMode ? 'bg-white/5 border-white/10 text-white hover:text-emerald-400' : 'bg-white border-slate-200 text-slate-700 hover:text-emerald-600 hover:bg-slate-50 shadow-sm'}`} onClick={() => setActiveTab('announcements')}>
                          <Bell className="w-5 h-5" />
                          {notifications.length > 0 && <span className={`absolute top-0 right-0 w-2.5 h-2.5 bg-rose-500 border-2 rounded-full ${darkMode ? 'border-[#060a10]' : 'border-slate-50'}`}></span>}
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar text-left">
                    
                    {/* VIEW: DASHBOARD */}
                    {activeTab === 'dashboard' && (
                       <div className={`space-y-10 animate-in fade-in duration-500 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                           <div className="grid lg:grid-cols-12 gap-8 items-stretch">
                               {/* Readiness Score */}
                               <div className={`lg:col-span-4 p-10 border rounded-[3rem] flex flex-col items-center justify-center text-center relative overflow-hidden group shadow-sm ${darkMode ? 'bg-gray-950 border-white/5' : 'bg-white border-slate-200 hover:border-emerald-200 transition-colors'}`}>
                                   <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Target className="w-32 h-32" /></div>
                                   <div className="relative w-40 h-40 mb-8">
                                      <svg className="w-full h-full transform -rotate-90">
                                         <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className={`${darkMode ? 'text-white/5' : 'text-slate-100'}`} />
                                         <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="440" strokeDashoffset="44" strokeLinecap="round" className="text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                      </svg>
                                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                                         <span className="text-4xl font-black">92%</span>
                                         <span className={`text-[10px] font-black uppercase tracking-widest ${darkMode ? 'text-gray-500' : 'text-slate-400'}`}>Score</span>
                                      </div>
                                   </div>
                                   <h3 className="text-xl font-bold mb-2 italic">Ready for Hacking!</h3>
                                   <p className={`text-xs font-bold uppercase tracking-tighter ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>Top 5% of SVSU Batch 2026</p>
                               </div>

                               {/* Hero Greeting */}
                               <div className="lg:col-span-8 grid md:grid-cols-2 gap-8">
                                   <div className="p-10 rounded-[3rem] bg-gradient-to-br from-indigo-600 to-blue-800 text-white flex flex-col justify-between relative overflow-hidden shadow-lg">
                                      <Activity className="absolute bottom-[-10%] right-[-10%] w-48 h-48 opacity-10" />
                                      <h2 className="text-3xl font-black leading-tight first-letter:text-5xl italic">Continue Your <br/> Java Odyssey.</h2>
                                      <button className="w-fit mt-8 px-8 py-3 bg-white text-indigo-700 font-black rounded-2xl text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-md">Resume Track</button>
                                   </div>
                                   <div className="grid grid-cols-1 gap-6">
                                      <div className={`p-8 border rounded-[2.5rem] flex items-center gap-6 shadow-sm ${darkMode ? 'bg-gray-900 border-white/5' : 'bg-white border-slate-200'}`}>
                                         <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500"><Trophy /></div>
                                         <div><div className="text-2xl font-black">12,450</div><div className={`text-[10px] font-black uppercase ${darkMode ? 'text-gray-500' : 'text-slate-400'}`}>Preparation XP</div></div>
                                      </div>
                                      <div className={`p-8 border rounded-[2.5rem] flex items-center gap-6 shadow-sm ${darkMode ? 'bg-gray-900 border-white/5' : 'bg-white border-slate-200'}`}>
                                         <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500"><Target /></div>
                                         <div><div className="text-2xl font-black">#54</div><div className={`text-[10px] font-black uppercase ${darkMode ? 'text-gray-500' : 'text-slate-400'}`}>Global Rank</div></div>
                                      </div>
                                   </div>
                               </div>
                           </div>

                           {/* CODING HEATMAP */}
                           <div className={`p-10 border rounded-[3.5rem] relative overflow-hidden shadow-sm ${darkMode ? 'bg-gray-950 border-white/5' : 'bg-white border-slate-200'}`}>
                              <div className="flex justify-between items-center mb-10">
                                 <div>
                                    <h3 className="text-xl font-black flex items-center gap-3 uppercase tracking-tighter italic">
                                       <Zap className="text-amber-500 w-5 h-5 fill-amber-500" /> Consistency Graph
                                    </h3>
                                    <p className={`text-xs font-bold uppercase tracking-widest mt-1 ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>Daily skill building activity</p>
                                 </div>
                              </div>
                              <div className="grid grid-cols-7 sm:grid-cols-14 md:grid-cols-21 lg:grid-cols-30 gap-2">
                                 {[...Array(150)].map((_, i) => {
                                    const colors = darkMode 
                                      ? ['bg-gray-900', 'bg-emerald-500/10', 'bg-emerald-500/40', 'bg-emerald-500']
                                      : ['bg-slate-100', 'bg-emerald-200', 'bg-emerald-400', 'bg-emerald-600'];
                                    const randomColor = colors[Math.floor(Math.random() * (i < 80 ? 2 : 4))];
                                    return <div key={i} className={`aspect-square rounded-md ${randomColor} hover:scale-125 transition-all cursor-help`} title="Problems Solved: 4"></div>
                                 })}
                              </div>
                           </div>
                       </div>
                    )}

                    {/* VIEW: ANNOUNCEMENTS */}
                    {activeTab === 'announcements' && (
                        <div className="animate-in slide-in-from-right duration-500 space-y-8">
                            <h2 className="text-4xl font-black mb-10">Campus Feed</h2>
                            <div className="grid gap-6">
                                {notifications.length > 0 ? notifications.map(post => (
                                    <div key={post.id} className={`p-10 border rounded-[3rem] relative overflow-hidden group transition-all shadow-sm ${darkMode ? 'bg-gray-950 border-white/5 hover:border-emerald-500/20' : 'bg-white border-slate-200 hover:border-emerald-300'}`}>
                                        <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity"><MessageSquare className="w-20 h-20" /></div>
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold italic ${post.role === 'faculty' ? 'bg-indigo-500/10 text-indigo-500' : 'bg-rose-500/10 text-rose-500'}`}>
                                                {post.from.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-black group-hover:text-emerald-500 transition-colors uppercase tracking-tight">{post.title}</h4>
                                                <p className={`text-[10px] font-black uppercase tracking-widest ${darkMode ? 'text-gray-600' : 'text-slate-400'}`}>Posted by {post.from} • {post.createdAt?.toDate ? post.createdAt.toDate().toLocaleDateString() : 'Just now'}</p>
                                            </div>
                                        </div>
                                        <p className={`text-lg font-medium leading-relaxed max-w-4xl ${darkMode ? 'text-gray-400' : 'text-slate-600'}`}>{post.description}</p>
                                    </div>
                                )) : (
                                    <div className="py-40 text-center opacity-40">
                                        <Bell className="w-20 h-20 mx-auto mb-6" />
                                        <p className="text-2xl font-black uppercase tracking-[0.2em] italic">No active broadcasts yet.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* VIEW: JOBS */}
                    {activeTab === 'jobs' && (
                        <div className="animate-in slide-in-from-bottom-6 duration-500 space-y-12">
                            <div className="flex justify-between items-end">
                                <div>
                                    <h2 className="text-4xl font-black mb-2">Opportunities</h2>
                                    <p className={`font-bold uppercase tracking-widest text-xs ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>Curated for your skills</p>
                                </div>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {liveJobs.map(job => (
                                    <div key={job.id} className={`p-8 border rounded-[3rem] group transition-all flex flex-col justify-between shadow-sm ${darkMode ? 'bg-gray-950 border-white/5 hover:border-emerald-500/30' : 'bg-white border-slate-200 hover:border-emerald-300 hover:shadow-lg'}`}>
                                        <div>
                                            <div className="flex justify-between items-start mb-8">
                                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl shadow-sm border ${darkMode ? 'bg-white text-black' : 'bg-slate-50 border-slate-100 text-slate-800 group-hover:bg-emerald-50 transition-colors'}`}>{job.company.charAt(0)}</div>
                                                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-500/10">{job.type}</span>
                                            </div>
                                            <h3 className="text-2xl font-black mb-1 group-hover:text-emerald-600 transition-colors uppercase tracking-tight">{job.title}</h3>
                                            <p className={`text-sm font-bold mb-6 uppercase tracking-tight ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>{job.company} • {job.location}</p>
                                            <div className="flex flex-wrap gap-2 mb-8">
                                                {job.skills?.split(',').map(s => <span key={s} className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase ${darkMode ? 'bg-white/5 text-gray-600' : 'bg-slate-100 text-slate-600'}`}>{s.trim()}</span>)}
                                            </div>
                                        </div>
                                        <div className={`pt-8 border-t flex items-center justify-between ${darkMode ? 'border-white/5' : 'border-slate-100'}`}>
                                            <div className="text-emerald-600 font-black text-xl">{job.stipend}</div>
                                            <button className={`px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${darkMode ? 'bg-emerald-600 text-white hover:scale-105' : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600'}`}>Apply Now</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* VIEW: AI RESUME SCORER */}
                    {activeTab === 'resume-ai' && (
                      <div className="animate-in slide-in-from-right duration-500 space-y-8">
                        <div className="flex flex-col gap-4">
                          <h2 className="text-4xl font-black italic text-emerald-500">AI Resume Scorer & Skill Gap</h2>
                          <p className={`font-bold uppercase tracking-widest text-xs ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>Verify your ATS compatibility and analyze missing skills for target companies.</p>
                        </div>
                        <div className="grid lg:grid-cols-2 gap-8">
                          <div className={`p-8 border rounded-[3rem] flex flex-col items-center justify-center text-center min-h-[300px] border-dashed transition-all cursor-pointer ${darkMode ? 'bg-gray-950 border-white/5 hover:border-emerald-500/50' : 'bg-white border-slate-300 hover:border-emerald-400 hover:bg-emerald-50/50'}`}>
                             <FileText className="w-16 h-16 text-emerald-500 mb-6" />
                             <h3 className="text-xl font-bold mb-2">Upload Resume (PDF)</h3>
                             <p className={`text-sm mb-6 ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>Drag and drop your latest resume to get an instant ATS score.</p>
                             <button className="px-6 py-3 bg-emerald-500/10 text-emerald-600 font-bold rounded-xl text-sm border border-emerald-500/20">Select File</button>
                          </div>
                          <div className={`p-8 border rounded-[3rem] relative overflow-hidden shadow-sm ${darkMode ? 'bg-gray-950 border-white/5' : 'bg-white border-slate-200'}`}>
                             <Bot className="absolute top-0 right-0 w-32 h-32 opacity-5" />
                             <h3 className="text-xl font-black mb-6 flex items-center gap-2"><Target className="text-amber-500"/> Skill Gap Analysis</h3>
                             <div className="space-y-4">
                                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-slate-600'}`}>Targeting <span className="font-bold">Google - Software Engineer</span></p>
                                <div className="space-y-2">
                                  <div className="flex justify-between text-xs font-bold"><span className="text-rose-500">Missing: System Design</span><span className={darkMode ? 'text-white' : 'text-slate-900'}>High Priority</span></div>
                                  <div className={`w-full rounded-full h-2 ${darkMode ? 'bg-gray-900' : 'bg-slate-100'}`}><div className="bg-rose-500 h-2 rounded-full w-1/4"></div></div>
                                </div>
                                <div className="space-y-2">
                                  <div className="flex justify-between text-xs font-bold"><span className="text-amber-500">Improve: Advanced Graphs</span><span className={darkMode ? 'text-white' : 'text-slate-900'}>Medium Priority</span></div>
                                  <div className={`w-full rounded-full h-2 ${darkMode ? 'bg-gray-900' : 'bg-slate-100'}`}><div className="bg-amber-500 h-2 rounded-full w-2/4"></div></div>
                                </div>
                                <button className={`w-full mt-6 py-3 rounded-xl font-bold text-xs transition-all ${darkMode ? 'bg-white/5 hover:bg-white/10 text-white' : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'}`}>Generate AI Prep Plan</button>
                             </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* VIEW: DOCUMENT VAULT */}
                    {activeTab === 'vault' && (
                      <div className="animate-in slide-in-from-right duration-500 space-y-8">
                        <div className="flex flex-col gap-4">
                          <h2 className="text-4xl font-black italic">Document Vault</h2>
                          <p className={`font-bold uppercase tracking-widest text-xs ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>Securely store 10th, 12th marksheet and certificates. One-time upload for all drives.</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                           {['10th Marksheet', '12th Marksheet', 'UG Degree/Provisional', 'Aadhar Card', 'Vaccination Certificate'].map((doc, i) => (
                             <div key={i} className={`p-6 border rounded-3xl flex flex-col items-center justify-center text-center group transition-all cursor-pointer shadow-sm ${darkMode ? 'bg-gray-950 border-white/5 hover:border-blue-500/30' : 'bg-white border-slate-200 hover:border-blue-400 hover:shadow-md'}`}>
                                <UploadCloud className="w-10 h-10 text-slate-400 group-hover:text-blue-500 mb-4 transition-colors" />
                                <h4 className="font-bold text-sm mb-1">{doc}</h4>
                                <p className="text-[10px] text-rose-500 font-black uppercase">Missing</p>
                             </div>
                           ))}
                        </div>
                      </div>
                    )}

                    {/* VIEW: RESOURCES */}
                    {activeTab === 'resources' && (
                      <div className="animate-in slide-in-from-right duration-500 space-y-12">
                        <div className="flex flex-col gap-4">
                          <h2 className="text-4xl font-black italic">SVSU Prime Library</h2>
                          <p className={`font-bold uppercase tracking-widest text-xs ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>Curated world-class learning platforms for free</p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                          {[
                            { name: 'GeeksforGeeks', site: 'gfg.org', color: 'bg-green-600', icon: <Code2 /> },
                            { name: 'Udemy Pro', site: 'udemy.com', color: 'bg-purple-600', icon: <Play /> },
                            { name: 'W3Schools', site: 'w3s.com', color: 'bg-emerald-600', icon: <Globe /> },
                            { name: 'Tutorial Point', site: 'tp.com', color: 'bg-blue-600', icon: <BookOpen /> }
                          ].map((res, idx) => (
                            <div key={idx} className={`p-8 border rounded-[3rem] group transition-all relative overflow-hidden flex flex-col justify-between shadow-sm ${darkMode ? 'bg-gray-950 border-white/5 hover:border-emerald-500/20' : 'bg-white border-slate-200 hover:border-emerald-300 hover:shadow-md'}`}>
                              <div className={`absolute top-0 right-0 w-32 h-32 ${res.color} opacity-[0.03] group-hover:opacity-[0.08] blur-[40px] rounded-full transition-all`}></div>
                              
                              <div className="relative z-10 text-left">
                                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-6 transition-all ${darkMode ? 'bg-white/5 border-white/5 text-gray-500 group-hover:scale-110 group-hover:bg-white/10 group-hover:text-emerald-400' : 'bg-slate-50 border-slate-100 text-slate-500 group-hover:scale-110 group-hover:bg-emerald-50 group-hover:border-emerald-100 group-hover:text-emerald-600'}`}>
                                  {res.icon}
                                </div>
                                <h3 className="text-xl font-black mb-1 uppercase tracking-tight italic">{res.name}</h3>
                                <p className={`text-[10px] font-black uppercase tracking-widest mb-8 ${darkMode ? 'text-gray-500' : 'text-slate-400'}`}>{res.site}</p>
                              </div>

                              <button className={`w-full py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${darkMode ? 'bg-white/5 group-hover:bg-emerald-600 text-gray-400 group-hover:text-white' : 'bg-slate-50 border border-slate-200 text-slate-600 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600'}`}>
                                Access Resource <ExternalLink className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* VIEW: PROFILE */}
                    {activeTab === 'profile' && (
                        <div className={darkMode ? 'text-white' : 'text-slate-900'}>
                           <ProfileSettings userProfile={userProfile} onUpdate={() => console.log('SVSU Profile Refreshed')} />
                        </div>
                    )}

                </div>
            </main>

            {/* CHATBOT INTEGRATION */}
            <div className="fixed bottom-8 right-8 z-50">
               {isChatOpen ? (
                 <div className={`w-80 border rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 ${darkMode ? 'bg-gray-900 border-emerald-500/30' : 'bg-white border-slate-200'}`}>
                    <div className="p-4 bg-emerald-600 flex justify-between items-center text-white">
                       <div className="flex items-center gap-2 font-bold"><Bot className="w-5 h-5"/> PrepAI Assistant</div>
                       <button onClick={() => setIsChatOpen(false)}><X className="w-4 h-4 hover:opacity-70"/></button>
                    </div>
                    <div className={`p-4 h-64 overflow-y-auto space-y-4 text-sm ${darkMode ? 'bg-gray-950 text-white' : 'bg-slate-50 text-slate-800'}`}>
                       <div className="flex gap-3">
                          <Bot className="w-6 h-6 text-emerald-500 shrink-0"/>
                          <div className={`p-3 rounded-r-xl rounded-bl-xl ${darkMode ? 'bg-gray-800 text-gray-200' : 'bg-white border border-slate-200 shadow-sm'}`}>Hello! I am PrepAI. Do you have any queries regarding placements or how to reset your CGPA?</div>
                       </div>
                    </div>
                    <div className={`p-3 border-t ${darkMode ? 'bg-gray-900 border-white/10' : 'bg-white border-slate-200'}`}>
                       <input type="text" placeholder="Type your query..." className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-emerald-500 ${darkMode ? 'bg-gray-950 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}/>
                    </div>
                 </div>
               ) : (
                 <button onClick={() => setIsChatOpen(true)} className="w-14 h-14 bg-emerald-600 rounded-full shadow-lg shadow-emerald-600/30 flex items-center justify-center text-white hover:scale-110 transition-transform">
                    <MessageCircle className="w-6 h-6" />
                 </button>
               )}
            </div>
        </div>
    );
}
