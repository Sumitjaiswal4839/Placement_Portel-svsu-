import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { db } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { 
  Users, Briefcase, GraduationCap, Trophy, 
  Map, Video, LogOut, UserCircle, 
  Send, CheckCircle2, AlertCircle, Menu, X, Sun, Moon, BarChart3, MessageSquare, CalendarCheck, Bot, Image as ImageIcon
} from 'lucide-react';
import ProfileSettings from '../components/ProfileSettings';

export default function FacultyDashboard() {
    const { logout, userProfile } = useAuth();
    const { isDarkMode: darkMode, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [activeMenu, setActiveMenu] = useState('welcome');
    const [isSidenavOpen, setIsSidenavOpen] = useState(false);

    // States for WhatsApp/Broadcast Tool
    const [broadcastMessage, setBroadcastMessage] = useState('');
    const [broadcastTarget, setBroadcastTarget] = useState('all');
    const [loading, setLoading] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (e) { console.error(e); }
    };

    const handleSendBroadcast = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!broadcastMessage) {
            alert("Please type a message to broadcast.");
            return;
        }
        setLoading(true);
        try {
            await addDoc(collection(db, "notifications"), {
                title: `Broadcast for ${broadcastTarget.toUpperCase()}`,
                description: broadcastMessage,
                from: userProfile?.name || 'Faculty Member',
                role: 'faculty',
                target: broadcastTarget,
                createdAt: new Date()
            });
            setSuccessMsg("Broadcast sent successfully to all students!");
            setBroadcastMessage('');
            setTimeout(() => setSuccessMsg(''), 4000);
        } catch (e: any) {
            console.error("Broadcast Error", e);
            alert("Error sending broadcast: " + e.message);
        } finally {
            setLoading(false);
        }
    };

    const navLinks = [
        { id: 'welcome', icon: <BarChart3 className="w-5 h-5"/>, label: 'Dashboard Overview' },
        { id: 'broadcast', icon: <MessageSquare className="w-5 h-5 text-emerald-500"/>, label: 'Student Broadcast' },
        { id: 'meetings', icon: <CalendarCheck className="w-5 h-5 text-blue-500"/>, label: 'Meetings Hub' },
        { id: 'analytics', icon: <GraduationCap className="w-5 h-5 text-amber-500"/>, label: 'Batch Analytics' },
        { id: 'ai-resume', icon: <Bot className="w-5 h-5 text-purple-500"/>, label: 'AI Reviewer' },
        { id: 'placement-heatmap', icon: <Map className="w-5 h-5 text-indigo-500"/>, label: 'Placement Heat-Map' },
        { id: 'mock-interview', icon: <Video className="w-5 h-5 text-rose-500"/>, label: 'Mock Interview' },
        { id: 'profile', icon: <UserCircle className="w-5 h-5 text-cyan-500"/>, label: 'My Console Profile' },
    ];

    return (
        <div className={`${darkMode ? 'bg-[#05080a] text-white' : 'bg-slate-50 text-slate-900'} min-h-screen flex flex-col font-['Outfit'] transition-colors duration-500`}>
            {/* Main Navbar */}
            <nav className={`fixed top-0 left-0 right-0 z-50 h-20 backdrop-blur-md border-b px-6 flex justify-between items-center ${darkMode ? 'bg-gray-950/20 border-white/5' : 'bg-white/90 border-slate-200 shadow-sm'}`}>
                <div className="flex items-center gap-3">
                    <button onClick={() => setIsSidenavOpen(true)} className={`lg:hidden p-2 rounded-lg ${darkMode ? 'bg-white/5 text-white' : 'bg-slate-100 text-slate-700'}`}>
                        <Menu className="w-6 h-6" />
                    </button>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-white shadow-md">
                        <GraduationCap className="w-6 h-6" />
                    </div>
                    <span className={`text-xl font-black uppercase tracking-widest ${darkMode ? 'text-white' : 'text-slate-900'}`}>PrepAI <span className="text-emerald-600">Faculty</span></span>
                </div>

                <div className="flex items-center gap-6">
                    <div className={`hidden lg:flex items-center gap-3 px-4 py-2 border rounded-xl ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                        <span className={`text-[10px] font-black uppercase tracking-widest italic ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>ID: {userProfile?.facultyId || 'FAC-102'}</span>
                    </div>
                    <button onClick={toggleTheme} className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${darkMode ? 'bg-white/5 border-white/10 text-white hover:text-emerald-400' : 'bg-white border-slate-200 text-slate-700 hover:text-emerald-600 shadow-sm'}`}>
                        {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>
                    <button onClick={handleLogout} className="text-rose-500 hover:text-rose-600 transition-all font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                        <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                    <div className={`w-10 h-10 rounded-full border flex items-center justify-center ${darkMode ? 'bg-white/5 border-white/10 text-emerald-400' : 'bg-slate-100 border-slate-200 text-emerald-600 shadow-sm'}`}>
                        <UserCircle />
                    </div>
                </div>
            </nav>

            <div className="flex flex-grow mt-20 relative">
                {/* Sidenav */}
                <aside className={`fixed lg:sticky top-20 h-[calc(100vh-80px)] w-72 backdrop-blur-3xl border-r p-6 transition-transform duration-300 z-40 ${darkMode ? 'bg-gray-950/80 border-white/5' : 'bg-white/95 border-slate-200 shadow-xl'} ${isSidenavOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                    <div className="flex justify-between items-center mb-6">
                       <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] px-4 ${darkMode ? 'text-gray-600' : 'text-slate-400'}`}>Panel Navigation</h3>
                       <button onClick={() => setIsSidenavOpen(false)} className="lg:hidden text-slate-500"><X className="w-5 h-5"/></button>
                    </div>
                    <nav className="space-y-2">
                        {navLinks.map(link => (
                            <button
                                key={link.id}
                                onClick={() => { setActiveMenu(link.id); setIsSidenavOpen(false); }}
                                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 text-sm font-bold ${activeMenu === link.id ? 'bg-emerald-600/10 text-emerald-600 border border-emerald-500/20 shadow-sm' : (darkMode ? 'text-gray-500 hover:text-white hover:bg-white/5' : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-100')}`}
                            >
                                {link.icon} <span>{link.label}</span>
                            </button>
                        ))}
                    </nav>

                    <div className="absolute bottom-10 left-6 right-6">
                        <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 text-white shadow-lg">
                            <p className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-80">Session Quality</p>
                            <p className="text-lg font-black leading-tight">Excellent <br /> Mentorship</p>
                            <div className="mt-4 flex -space-x-2">
                                {[1,2,3,4].map(i => <div key={i} className="w-7 h-7 rounded-full border-2 border-indigo-700 bg-slate-200 flex items-center justify-center text-[10px] text-indigo-900 font-black">St</div>)}
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 p-8 lg:p-12 overflow-y-auto custom-scrollbar">

                    {/* Welcome Menu */}
                    {activeMenu === 'welcome' && (
                        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 space-y-12 text-left">
                            <section className="p-12 rounded-[3.5rem] bg-gradient-to-br from-emerald-600 to-teal-800 text-white relative overflow-hidden shadow-2xl">
                                <div className="absolute top-0 right-0 p-12 opacity-10"><Bot className="w-72 h-72 text-white" /></div>
                                <div className="relative z-10">
                                    <h1 className="text-5xl font-black mb-4">Welcome Back, {userProfile?.name?.split(' ')[0] || 'Professor'}!</h1>
                                    <p className="text-xl text-emerald-50 max-w-2xl font-medium leading-relaxed opacity-90">Everything looks optimized for your mentor sessions today. You have 3 appointments scheduled.</p>
                                    <div className="mt-10 flex gap-4">
                                        <button onClick={() => setActiveMenu('broadcast')} className="px-8 py-4 bg-white text-emerald-800 font-black rounded-2xl shadow-xl hover:scale-105 transition-all">Create Announcement</button>
                                        <button onClick={() => setActiveMenu('meetings')} className="px-8 py-4 bg-emerald-900/40 text-white border border-white/20 font-black rounded-2xl backdrop-blur-md hover:bg-emerald-900/60 transition-all">View Meetings</button>
                                    </div>
                                </div>
                            </section>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {[
                                    { title: 'Registered Students', val: '450+', icon: <UserCircle className="text-blue-500"/>, color: 'border-blue-200', hoverBg: 'hover:bg-blue-50' },
                                    { title: 'Completed Sessions', val: '128', icon: <CheckCircle2 className="text-emerald-500"/>, color: 'border-emerald-200', hoverBg: 'hover:bg-emerald-50' },
                                    { title: 'AI Readiness Avg', val: '84%', icon: <Bot className="text-purple-500"/>, color: 'border-purple-200', hoverBg: 'hover:bg-purple-50' },
                                ].map((stat, i) => (
                                    <div key={i} className={`p-8 border rounded-[2.5rem] group transition-all shadow-sm ${darkMode ? `bg-gray-950 border-white/5 hover:bg-white/[0.02]` : `bg-white ${stat.color} ${stat.hoverBg}`}`}>
                                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${darkMode ? 'bg-white/5' : 'bg-slate-50 border border-slate-100'}`}>{stat.icon}</div>
                                        <div className={`text-4xl font-black mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{stat.val}</div>
                                        <div className={`text-[10px] font-black uppercase tracking-widest ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>{stat.title}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Broadcast Tool */}
                    {activeMenu === 'broadcast' && (
                        <div className="animate-in slide-in-from-right duration-500 text-left">
                            <div className="flex justify-between items-end mb-12">
                                <div>
                                    <h2 className={`text-4xl font-black mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Student Broadcast</h2>
                                    <p className={`font-medium italic ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>Reach everyone instantly via their dashboard news feed.</p>
                                </div>
                                <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-emerald-100 border border-emerald-200 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                                    <Send className="w-3 h-3" /> Live Channel
                                </div>
                            </div>
                            
                            {successMsg && (
                                <div className="mb-8 p-6 bg-emerald-100 border border-emerald-200 text-emerald-800 rounded-3xl flex items-center gap-4 animate-pulse shadow-sm">
                                    <CheckCircle2 className="text-emerald-600" /> <span className="font-bold">{successMsg}</span>
                                </div>
                            )}

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                                <div className="lg:col-span-8 flex flex-col gap-6">
                                    <div className={`p-10 border rounded-[3rem] shadow-xl ${darkMode ? 'bg-gray-950 border-white/5' : 'bg-white border-slate-200'}`}>
                                        <div className="flex justify-between items-center mb-8">
                                            <h4 className={`text-lg font-black uppercase tracking-tighter italic ${darkMode ? 'text-white' : 'text-slate-900'}`}>Official Broadcast</h4>
                                            <div className="flex gap-4">
                                                <button className={`transition-colors ${darkMode ? 'text-gray-500 hover:text-white' : 'text-slate-400 hover:text-emerald-600'}`}><ImageIcon /></button>
                                            </div>
                                        </div>
                                        <textarea 
                                            rows={8} 
                                            value={broadcastMessage}
                                            onChange={(e) => setBroadcastMessage(e.target.value)}
                                            placeholder="Example: Dear Students, the Google Girl Hackathon registrations are live. Check the link below to apply..." 
                                            className={`w-full p-8 rounded-[2rem] border focus:outline-none resize-none mb-8 text-lg font-medium transition-all ${darkMode ? 'bg-white/[0.02] border-white/5 text-white focus:border-emerald-500/50 placeholder:text-gray-700' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-emerald-400 focus:bg-white focus:shadow-sm placeholder:text-slate-400'}`}
                                        ></textarea>
                                        <button 
                                            disabled={loading}
                                            onClick={handleSendBroadcast} 
                                            className={`w-full flex items-center justify-center gap-3 py-6 rounded-3xl font-black text-lg transition-all active:scale-95 disabled:opacity-50 ${darkMode ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-600/20' : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg'}`}
                                        >
                                            {loading ? 'Transmitting...' : <><Send className="w-6 h-6" /> Send Broadcast Now</>}
                                        </button>
                                    </div>
                                </div>

                                <div className="lg:col-span-4 flex flex-col gap-8">
                                    <div className={`p-8 border rounded-[2.5rem] shadow-sm ${darkMode ? 'bg-gray-900 border-white/5' : 'bg-white border-slate-200'}`}>
                                        <h4 className={`text-xs font-black uppercase tracking-widest mb-6 ${darkMode ? 'text-gray-500' : 'text-slate-400'}`}>Target Audience</h4>
                                        <div className="space-y-3">
                                            {['all', 'cse', 'it', 'final-year'].map(target => (
                                                <button 
                                                    key={target}
                                                    onClick={() => setBroadcastTarget(target)}
                                                    className={`w-full text-left px-6 py-4 rounded-2xl font-bold transition-all border ${broadcastTarget === target ? 'bg-emerald-600 text-white border-emerald-500 shadow-md' : (darkMode ? 'bg-gray-950 text-gray-500 border-white/5 hover:border-white/20' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-100')}`}
                                                >
                                                    {target.toUpperCase()} {target === 'all' ? 'Students' : 'Specialization'}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className={`p-8 border rounded-[2.5rem] flex items-start gap-4 shadow-sm ${darkMode ? 'bg-gray-950 border-rose-500/10' : 'bg-rose-50 border-rose-100'}`}>
                                        <AlertCircle className="w-6 h-6 text-rose-500 shrink-0" />
                                        <p className={`text-[10px] font-bold leading-relaxed uppercase tracking-tighter italic ${darkMode ? 'text-gray-500' : 'text-rose-700'}`}>
                                            Broadcasts are permanent and sent to all verified student consoles. Please ensure academic relevance.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Meetings & Appointments */}
                    {activeMenu === 'meetings' && (
                        <div className="animate-in slide-in-from-bottom-6 duration-500 text-left">
                            <h2 className={`text-4xl font-black mb-12 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Mentorship Hub</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {[
                                    { name: 'Jane Cooper', dept: 'CSE - Final Year', time: '10:30 AM', status: 'Upcoming' },
                                    { name: 'Alex Smith', dept: 'IT - 3rd Year', time: '01:00 PM', status: 'Pending' },
                                    { name: 'Rohan Verma', dept: 'ECE - Final Year', time: '04:15 PM', status: 'Upcoming' },
                                ].map((meet, i) => (
                                    <div key={i} className={`p-8 border rounded-[3rem] group transition-all shadow-sm ${darkMode ? 'bg-gray-950 border-white/5 hover:border-blue-500/30' : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-md'}`}>
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xl italic">{meet.name.charAt(0)}</div>
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${meet.status === 'Pending' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>{meet.status}</span>
                                        </div>
                                        <h3 className={`text-2xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{meet.name}</h3>
                                        <p className={`text-xs font-bold mb-8 ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>{meet.dept}</p>
                                        <div className="flex items-center gap-3 mb-8 text-blue-500 font-black">
                                            <CalendarCheck className="w-5 h-5" /> <span>Today • {meet.time}</span>
                                        </div>
                                        <div className="flex gap-2">
                                            <button className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-sm transition-colors">JOIN MEET</button>
                                            <button className={`px-4 py-3 rounded-xl transition-colors ${darkMode ? 'bg-white/5 text-gray-500 hover:bg-white/10' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}><X className="w-4 h-4" /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* PROFILE SETTINGS VIEW */}
                    {activeMenu === 'profile' && (
                        <div className={darkMode ? 'text-white' : 'text-slate-900'}>
                           <ProfileSettings userProfile={userProfile} onUpdate={() => console.log('Faculty Profile Sync')} />
                        </div>
                    )}

                    {/* VIEW: MOCK INTERVIEW RECORDINGS */}
                    {activeMenu === 'mock-interview' && (
                        <div className="animate-in slide-in-from-right duration-500 text-left">
                            <h2 className={`text-4xl font-black mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Interview Recording Review</h2>
                            <p className={`font-medium italic mb-12 ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>Watch AI mock interviews and provide manual feedback to students.</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {[
                                    { name: 'Aman Sharma', role: 'SDE Intern', score: '82%', date: '2 hours ago', duration: '45 mins' },
                                    { name: 'Priya Patel', role: 'Frontend Dev', score: '91%', date: 'Yesterday', duration: '30 mins' },
                                    { name: 'Rahul Verma', role: 'Data Analyst', score: '65%', date: '2 days ago', duration: '50 mins' }
                                ].map((record, i) => (
                                    <div key={i} className={`p-8 border rounded-[3rem] group transition-all flex flex-col justify-between shadow-sm ${darkMode ? 'bg-gray-950 border-white/5 hover:border-emerald-500/30' : 'bg-white border-slate-200 hover:border-emerald-300 hover:shadow-md'}`}>
                                        <div>
                                            <div className="flex justify-between items-start mb-6">
                                                <div className="flex gap-4 items-center">
                                                    <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-black text-xl italic">{record.name.charAt(0)}</div>
                                                    <div>
                                                        <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-900'}`}>{record.name}</h3>
                                                        <p className={`text-xs uppercase font-black ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>{record.role}</p>
                                                    </div>
                                                </div>
                                                <span className={`px-4 py-1.5 rounded-full text-[12px] font-black ${record.score > '80%' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>{record.score}</span>
                                            </div>
                                            <div className={`aspect-video rounded-2xl mb-6 relative group/video cursor-pointer overflow-hidden border ${darkMode ? 'bg-gray-900 border-white/5' : 'bg-slate-100 border-slate-200'}`}>
                                                <div className="absolute inset-0 bg-black/40 group-hover/video:bg-black/20 transition-all flex items-center justify-center">
                                                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg">
                                                        <Video className="w-6 h-6 text-white ml-1" />
                                                    </div>
                                                </div>
                                                <div className="absolute bottom-4 right-4 bg-black/70 px-3 py-1 rounded-lg text-xs font-bold text-white backdrop-blur-sm">{record.duration}</div>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <button className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700 transition-colors shadow-sm">Add Manual Feedback</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Placeholder for other menus */}
                    {!['welcome', 'broadcast', 'meetings', 'profile', 'mock-interview'].includes(activeMenu) && (
                         <div className={`flex flex-col items-center justify-center h-[50vh] text-center opacity-40 select-none pointer-events-none ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                            <Bot className="w-24 h-24 mb-6 animate-bounce" />
                            <h2 className="text-3xl font-black italic">Module Syncing...</h2>
                            <p className="text-sm font-bold uppercase tracking-widest mt-4">We are integrating {activeMenu} with your institution's main server.</p>
                         </div>
                    )}

                </main>
            </div>
        </div>
    );
}
