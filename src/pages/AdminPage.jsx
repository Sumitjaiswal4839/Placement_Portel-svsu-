import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Trophy, Users, GraduationCap, Briefcase, 
  Shield, Bell, Search, Settings, 
  Menu, X, LogOut, PlusSquare, 
  Trash2, CheckCircle, Clock, BarChart3,
  Calendar, Zap, Sparkles, Filter, Megaphone,
  UserCheck, UserX
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { 
  collection, query, getDocs, 
  addDoc, deleteDoc, doc, updateDoc, 
  onSnapshot, where, orderBy, limit 
} from 'firebase/firestore';

export default function AdminPage() {
    const { logout, userProfile } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSidenavOpen, setIsSidenavOpen] = useState(false);
    const [userListTab, setUserListTab] = useState('students');
    
    // State for Dynamic Data
    const [allUsers, setAllUsers] = useState([]);
    const [pendingRequests, setPendingRequests] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [notificationsList, setNotificationsList] = useState([]);
    const [loadingAction, setLoadingAction] = useState(null);
    const [stats, setStats] = useState({
      users: 0,
      faculty: 0,
      jobs: 0,
      applications: 0
    });

    const [isJobModalOpen, setIsJobModalOpen] = useState(false);
    const [isNotifyModalOpen, setIsNotifyModalOpen] = useState(false);
    const [newJob, setNewJob] = useState({
        title: "", company: "", location: "",
        type: "Full-time", stipend: "", skills: ""
    });
    const [notification, setNotification] = useState({ title: "", description: "" });

    // Handle Approvals
    const handleApproveFaculty = async (uid) => {
        setLoadingAction(uid);
        try {
          await updateDoc(doc(db, "users", uid), {
            role: 'faculty',
            approved: true
          });
          alert("Faculty member approved successfully!");
        } catch (e) {
          alert("Error: Database permission restricted.");
        } finally {
          setLoadingAction(null);
        }
    };

    const handleRejectFaculty = async (uid) => {
        if (!confirm("Are you sure you want to reject this request?")) return;
        setLoadingAction(uid);
        try {
          await deleteDoc(doc(db, "users", uid));
          alert("Request rejected and removed.");
        } catch (e) { } finally { setLoadingAction(null); }
    };

    // Real-time listener for Pending Faculty & Users
    useEffect(() => {
        // 1. Listen for Pending Requests
        const qPending = query(collection(db, "users"), where("role", "==", "pending_faculty"));
        const unsubPending = onSnapshot(qPending, (snapshot) => {
           setPendingRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        });

        // 2. Listen for All Users & Stats
        const qUsers = query(collection(db, "users"));
        const unsubUsers = onSnapshot(qUsers, (snapshot) => {
           const usersList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
           setAllUsers(usersList);
           setStats(prev => ({ 
              ...prev, 
              users: usersList.filter(u => u.role === 'student').length,
              faculty: usersList.filter(u => u.role === 'faculty').length
           }));
        });

        // 3. Listen for Jobs
        const qJobs = query(collection(db, "jobs"), orderBy("createdAt", "desc"));
        const unsubJobs = onSnapshot(qJobs, (snapshot) => {
           const jobsList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
           setJobs(jobsList);
           setStats(prev => ({ ...prev, jobs: jobsList.length }));
        });

        // 4. Listen for Broadcasts (Notifications)
        const qNotify = query(collection(db, "notifications"), orderBy("createdAt", "desc"));
        const unsubNotify = onSnapshot(qNotify, (snapshot) => {
           setNotificationsList(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        });

        return () => { unsubPending(); unsubUsers(); unsubJobs(); unsubNotify(); };
    }, []);

    const handleSendNotify = async (e) => {
        e.preventDefault();
        try {
          await addDoc(collection(db, "notifications"), { ...notification, createdAt: new Date(), from: "Admin" });
          setIsNotifyModalOpen(false);
          setNotification({ title: "", description: "" });
          alert("Broadcast sent!");
        } catch (e) { }
    };

    const handleCreateJob = async (e) => {
        e.preventDefault();
        try {
          await addDoc(collection(db, "jobs"), { ...newJob, createdAt: new Date(), postedBy: userProfile?.uid || 'admin' });
          setIsJobModalOpen(false);
          setNewJob({ title: "", company: "", location: "", type: "Full-time", stipend: "", skills: "" });
          alert("Job successfully posted!");
        } catch (e) { }
    };

    const handleLogout = async () => { try { await logout(); navigate('/'); } catch (e) { } };

    const navItems = [
        { id: 'dashboard', icon: <BarChart3 className="w-5 h-5"/>, label: 'Dashboard', group: 'Main' },
        { id: 'jobs', icon: <Briefcase className="w-5 h-5"/>, label: 'Post Jobs', group: 'Engagement' },
        { id: 'broadcast-manager', icon: <Megaphone className="w-5 h-5"/>, label: 'Broadcast Manager', group: 'Engagement' },
        { id: 'approvals', icon: <UserCheck className="w-5 h-5"/>, label: 'User Approvals', group: 'Users', badge: pendingRequests.length > 0 ? pendingRequests.length : null },
        { id: 'manage-users', icon: <Users className="w-5 h-5"/>, label: 'All Registered Users', group: 'Users' },
        { id: 'content', icon: <Sparkles className="w-5 h-5"/>, label: 'Site Content', group: 'Maintenance' },
        { id: 'analytics', icon: <Zap className="w-5 h-5"/>, label: 'Detailed Analytics', group: 'Maintenance' },
        { id: 'settings', icon: <Settings className="w-5 h-5"/>, label: 'Panel Settings', group: 'Maintenance' },
    ];

    return (
        <div className="flex h-screen bg-[#05080a] text-gray-200 font-['Outfit'] overflow-hidden">
            <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-gray-950/80 backdrop-blur-3xl border-r border-white/5 transition-transform duration-300 lg:static lg:translate-x-0 ${isSidenavOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex flex-col h-full text-left">
                    <div className="p-8 pb-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20"><Shield className="w-6 h-6" /></div>
                        <div><h2 className="text-xl font-black text-white leading-tight">Admin<span className="text-emerald-400">Hub</span></h2><p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Portal v2.0</p></div>
                    </div>
                    <nav className="flex-1 px-4 py-8 space-y-6 overflow-y-auto">
                        {['Main', 'Engagement', 'Users', 'Maintenance'].map(group => (
                          <div key={group}>
                             <h3 className="px-4 text-[10px] font-black text-gray-600 uppercase tracking-widest mb-3">{group}</h3>
                             <div className="space-y-1">
                                {navItems.filter(i => i.group === group).map(item => (
                                  <button key={item.id} onClick={() => { setActiveTab(item.id); setIsSidenavOpen(false); }} className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all text-sm ${activeTab === item.id ? 'bg-emerald-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                                    <div className="flex items-center gap-3">{item.icon} {item.label}</div>
                                    {item.badge && <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-black animate-pulse">{item.badge}</span>}
                                  </button>
                                ))}
                             </div>
                          </div>
                        ))}
                    </nav>
                </div>
            </aside>
            <main className="flex-1 flex flex-col min-w-0 bg-[#060a10]">
                <header className="h-20 bg-gray-950/20 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-8 z-10">
                    <div className="flex items-center gap-4"><button onClick={() => setIsSidenavOpen(true)} className="lg:hidden p-2 rounded-lg bg-white/5 text-white"><Menu /></button><h1 className="text-xl font-black text-white capitalize">{activeTab.replace('-', ' ')}</h1></div>
                    <div className="flex items-center gap-6"><div className="hidden md:flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-gray-500"><Search className="w-4 h-4" /><input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-xs text-white" /></div></div>
                </header>
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    {activeTab === 'dashboard' && (
                       <div className="space-y-10">
                           <div className="p-10 rounded-[2.5rem] bg-gradient-to-br from-emerald-600 to-teal-800 overflow-hidden text-white shadow-2xl relative"><div className="absolute top-0 right-0 p-10 opacity-10"><Shield className="w-48 h-48" /></div><h2 className="text-3xl font-black mb-2 text-left">System Overview</h2><p className="opacity-80 font-medium text-left">Real-time stats from Firebase Database.</p></div>
                           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                              {[
                                { label: 'Total Students', value: stats.users || 0, icon: <GraduationCap />, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                                { label: 'Faculty Active', value: stats.faculty || 0, icon: <Users />, color: 'text-blue-400', bg: 'bg-blue-500/10' },
                                { label: 'Pending Apps', value: pendingRequests.length, icon: <UserCheck />, color: 'text-amber-400', bg: 'bg-amber-500/10' },
                                { label: 'Open Jobs', value: stats.jobs || 0, icon: <Briefcase />, color: 'text-rose-400', bg: 'bg-rose-500/10' },
                              ].map((stat, i) => (
                                <div key={i} className="p-6 bg-gray-900 border border-white/5 rounded-3xl group">
                                   <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-6`}>{stat.icon}</div>
                                   <div className="text-3xl font-black text-white mb-1">{stat.value}</div><div className="text-xs font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
                                </div>
                              ))}
                           </div>
                       </div>
                    )}
                     {activeTab === 'approvals' && (
                        <div className="animate-in slide-in-from-right duration-500 text-left">
                           <h2 className="text-3xl font-black text-white mb-10">Pending Faculty Requests</h2>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {pendingRequests.length > 0 ? pendingRequests.map(req => (
                                 <div key={req.id} className="p-8 bg-gray-950 border border-white/5 rounded-[2.5rem] group relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><UserCheck className="w-20 h-20" /></div>
                                    <div className="flex gap-6 items-start mb-8">
                                       <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center"><Users /></div>
                                       <div><h3 className="text-xl font-bold text-white capitalize">{req.name || req.email.split('@')[0]}</h3><p className="text-sm text-gray-500 font-medium">{req.department} • {req.facultyId}</p><p className="text-[10px] text-amber-500 font-black uppercase tracking-widest mt-1">Status: Unverified</p></div>
                                    </div>
                                    <div className="flex gap-3 relative z-10">
                                       <button disabled={loadingAction === req.id} onClick={() => handleApproveFaculty(req.id)} className="flex-1 py-4 bg-emerald-600 text-white font-black rounded-2xl text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-lg active:scale-95 disabled:opacity-50">Approve Access</button>
                                       <button disabled={loadingAction === req.id} onClick={() => handleRejectFaculty(req.id)} className="px-6 py-4 bg-rose-500/10 text-rose-400 font-black rounded-2xl text-xs uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all">Reject</button>
                                    </div>
                                 </div>
                              )) : (
                                 <div className="col-span-full py-40 text-center text-gray-600 font-black italic uppercase tracking-widest">No pending faculty requests to review.</div>
                              )}
                           </div>
                        </div>
                     )}
                    {activeTab === 'manage-users' && (
                       <div className="animate-in fade-in slide-in-from-bottom-6 duration-500 text-left">
                          <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
                             <div>
                                <h2 className="text-3xl font-black text-white mb-2">Registered Directory</h2>
                                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest italic">Real-time database of all platform members.</p>
                             </div>
                             <div className="flex gap-2 p-1 bg-white/5 border border-white/5 rounded-2xl">
                                <button onClick={() => setUserListTab('students')} className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${userListTab === 'students' ? 'bg-emerald-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}>Students ({allUsers.filter(u => u.role === 'student').length})</button>
                                <button onClick={() => setUserListTab('faculty')} className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${userListTab === 'faculty' ? 'bg-emerald-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}>Faculty ({allUsers.filter(u => u.role === 'faculty').length})</button>
                             </div>
                          </div>

                          <div className="bg-gray-950 border border-white/5 rounded-[2.5rem] overflow-hidden">
                             <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                   <thead>
                                      <tr className="border-b border-white/5 bg-white/[0.02]">
                                         <th className="p-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Identify / Email</th>
                                         <th className="p-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Department / ID</th>
                                         <th className="p-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Date Joined</th>
                                         <th className="p-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Operations</th>
                                      </tr>
                                   </thead>
                                   <tbody className="divide-y divide-white/5">
                                      {(userListTab === 'students' ? allUsers.filter(u => u.role === 'student') : allUsers.filter(u => u.role === 'faculty')).length > 0 ? (
                                         (userListTab === 'students' ? allUsers.filter(u => u.role === 'student') : allUsers.filter(u => u.role === 'faculty')).map(user => (
                                            <tr key={user.id} className="group hover:bg-white/[0.01] transition-colors">
                                               <td className="p-6">
                                                  <div className="flex items-center gap-4">
                                                     <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-emerald-400 font-bold italic">{user.name?.charAt(0) || user.email.charAt(0).toUpperCase()}</div>
                                                     <div><p className="font-bold text-white text-sm">{user.name || 'Anonymous User'}</p><p className="text-xs text-gray-500 font-medium">{user.email}</p></div>
                                                  </div>
                                               </td>
                                               <td className="p-6">
                                                  <p className="text-xs font-bold text-gray-300 uppercase tracking-tight">{user.department || user.facultyId || 'General Batch'}</p>
                                               </td>
                                               <td className="p-6 text-xs text-gray-500 font-mono">
                                                  {user.createdAt?.toDate ? user.createdAt.toDate().toLocaleDateString() : 'Historical Record'}
                                               </td>
                                               <td className="p-6">
                                                  <div className="flex gap-2">
                                                     <button onClick={async () => { if(confirm('Are you sure you want to delete this user?')) await deleteDoc(doc(db, "users", user.id)); }} className="p-2.5 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-all"><Trash2 className="w-4 h-4" /></button>
                                                     <button className="p-2.5 rounded-xl bg-white/5 text-gray-500 hover:text-white transition-all"><Settings className="w-4 h-4" /></button>
                                                  </div>
                                               </td>
                                            </tr>
                                         ))
                                      ) : (
                                         <tr>
                                            <td colSpan="4" className="p-20 text-center text-gray-600 font-black italic uppercase tracking-widest">No users found in this directory category.</td>
                                         </tr>
                                      )}
                                   </tbody>
                                </table>
                             </div>
                          </div>
                       </div>
                    )}

                    {activeTab === 'broadcast-manager' && (
                       <div className="animate-in slide-in-from-right duration-500 text-left">
                          <div className="flex justify-between items-end mb-10">
                             <div>
                                <h2 className="text-3xl font-black text-white mb-2">Broadcast Control</h2>
                                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest italic font-medium leading-relaxed">Manage system-wide announcements and faculty broadcasts.</p>
                             </div>
                             <button onClick={() => setIsNotifyModalOpen(true)} className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-lg flex items-center gap-2">
                                <PlusSquare className="w-4 h-4" /> New Broadcast
                             </button>
                          </div>

                          <div className="grid gap-6">
                             {notificationsList.length > 0 ? notificationsList.map(item => (
                                <div key={item.id} className="p-8 bg-gray-950 border border-white/5 rounded-[2.5rem] group relative overflow-hidden transition-all hover:border-emerald-500/20">
                                   <div className="flex justify-between items-start relative z-10">
                                      <div className="flex items-start gap-5">
                                         <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.from === 'Admin' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'}`}>
                                            <Bell className="w-6 h-6" />
                                         </div>
                                         <div>
                                            <div className="flex items-center gap-3 mb-1">
                                               <h3 className="text-xl font-bold text-white">{item.title}</h3>
                                               <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest ${item.from === 'Admin' ? 'bg-emerald-500 text-black' : 'bg-blue-600 text-white'}`}>{item.from}</span>
                                            </div>
                                            <p className="text-gray-400 text-sm font-medium leading-relaxed mb-4 max-w-3xl">{item.description}</p>
                                            <div className="flex items-center gap-6 text-[10px] text-gray-600 font-bold uppercase tracking-widest">
                                               <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleString() : 'Just now'}</span>
                                               {item.target && <span className="flex items-center gap-2 font-black text-emerald-500/60 "><Users className="w-3.5 h-3.5" /> Target: {item.target.toUpperCase()}</span>}
                                            </div>
                                         </div>
                                      </div>
                                      <div className="flex gap-2">
                                         <button onClick={async () => { if(confirm('Remove this broadcast globally?')) await deleteDoc(doc(db, "notifications", item.id)); }} className="p-3 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                                            <Trash2 className="w-5 h-5" />
                                         </button>
                                      </div>
                                   </div>
                                </div>
                             )) : (
                                <div className="py-40 text-center opacity-20 flex flex-col items-center">
                                   <Megaphone className="w-20 h-20 mb-6" />
                                   <p className="text-2xl font-black uppercase tracking-[0.2em] italic">No active broadcast found.</p>
                                </div>
                             )}
                          </div>
                       </div>
                    )}

                </div>
            </main>
            {/* JOBS & NOTIFICATION MODALS (SAME AS BEFORE) */}
        </div>
    );
}
