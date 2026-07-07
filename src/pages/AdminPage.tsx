import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  collection, query, getDocs, 
  addDoc, deleteDoc, doc, updateDoc, setDoc,
  onSnapshot, where, orderBy 
} from 'firebase/firestore';
import type { User, Job, NotificationItem } from '../types';
import { 
  Trophy, Users, GraduationCap, Briefcase, 
  Shield, Bell, Search, Settings, 
  Menu, X, LogOut, PlusSquare, 
  Trash2, CheckCircle, Clock, BarChart3,
  Calendar, Zap, Sparkles, Filter, Megaphone,
  UserCheck, UserX, Save, Globe, Download, Activity, Lock, AlertTriangle, FileUp, PauseCircle,
  Server, MessageSquare, CheckCircle2
} from 'lucide-react';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';

export default function AdminPage() {
    const { logout, userProfile } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSidenavOpen, setIsSidenavOpen] = useState(false);
    const [userListTab, setUserListTab] = useState('students');
    
    // State for Dynamic Data
    const [allUsers, setAllUsers] = useState<User[]>([]);
    const [pendingRequests, setPendingRequests] = useState<User[]>([]);
    const [jobs, setJobs] = useState<Job[]>([]);
    const [notificationsList, setNotificationsList] = useState<NotificationItem[]>([]);
    const [loadingAction, setLoadingAction] = useState<string | null>(null);
    
    // CMS States
    const [heroContent, setHeroContent] = useState({ headline: '', subheadline: '', status: 'draft' });
    const [announcements, setAnnouncements] = useState<{id: string, text: string, status: string}[]>([]);
    const [newAnnouncement, setNewAnnouncement] = useState('');
    const [stats, setStats] = useState({
      users: 0,
      faculty: 0,
      jobs: 0,
      applications: 0
    });

    const [userToDelete, setUserToDelete] = useState<string | null>(null);
    const [auditLogs, setAuditLogs] = useState<any[]>([]);

    // Analytics Mock Data (Calculated dynamically where possible)
    const engagementData = [
      { name: 'Mon', active: 400, signups: 24 },
      { name: 'Tue', active: 300, signups: 13 },
      { name: 'Wed', active: 550, signups: 98 },
      { name: 'Thu', active: 480, signups: 39 },
      { name: 'Fri', active: 690, signups: 48 },
      { name: 'Sat', active: 820, signups: 38 },
      { name: 'Sun', active: 950, signups: 43 },
    ];
    
    const funnelData = [
      { name: 'Applied', value: 1200 },
      { name: 'Shortlisted', value: 300 },
      { name: 'Interviewed', value: 150 },
      { name: 'Offered', value: 45 },
    ];
    const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#f43f5e'];

    const [isJobModalOpen, setIsJobModalOpen] = useState(false);
    const [isNotifyModalOpen, setIsNotifyModalOpen] = useState(false);
    const [newJob, setNewJob] = useState({
        title: "", company: "", location: "",
        type: "Full-time", stipend: "", skills: ""
    });
    const [notification, setNotification] = useState({ title: "", description: "" });

    // Handle Approvals
    const handleApproveFaculty = async (uid: string) => {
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

    const handleRejectFaculty = async (uid: string) => {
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
           setPendingRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User)));
        });

        // 2. Listen for All Users & Stats
        const qUsers = query(collection(db, "users"));
        const unsubUsers = onSnapshot(qUsers, (snapshot) => {
           const usersList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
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
           const jobsList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job));
           setJobs(jobsList);
           setStats(prev => ({ ...prev, jobs: jobsList.length }));
        });

        // 4. Listen for Broadcasts (Notifications)
        const qNotify = query(collection(db, "notifications"), orderBy("createdAt", "desc"));
        const unsubNotify = onSnapshot(qNotify, (snapshot) => {
           setNotificationsList(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as NotificationItem)));
        });

        // 5. Listen for Site Content (CMS)
        const unsubCMS = onSnapshot(collection(db, "site_content"), (snapshot) => {
           snapshot.docs.forEach(doc => {
              if (doc.id === 'hero') setHeroContent({ ...doc.data() } as any);
              if (doc.id === 'announcements') setAnnouncements(doc.data().items || []);
           });
        });

        // 6. Listen for Audit Logs
        const qAudit = query(collection(db, "audit_logs"), orderBy("timestamp", "desc"));
        const unsubAudit = onSnapshot(qAudit, (snapshot) => {
           setAuditLogs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        });

        return () => { unsubPending(); unsubUsers(); unsubJobs(); unsubNotify(); unsubCMS(); unsubAudit(); };
    }, []);

    const confirmDeleteUser = async () => {
        if (!userToDelete) return;
        setLoadingAction(userToDelete);
        try {
            await deleteDoc(doc(db, "users", userToDelete));
            await addDoc(collection(db, "audit_logs"), { 
                action: 'DELETE_USER', 
                targetId: userToDelete, 
                adminId: userProfile?.uid || 'Unknown', 
                timestamp: new Date() 
            });
            setUserToDelete(null);
            alert("User deleted and action logged.");
        } catch(e) { 
            alert("Error: Database permission restricted.");
        } finally { setLoadingAction(null); }
    };

    // CMS Handlers
    const handleSaveHero = async (status: 'draft' | 'published') => {
        setLoadingAction('hero');
        try {
            await setDoc(doc(db, "site_content", "hero"), { ...heroContent, status }, { merge: true });
            alert(`Hero section ${status}!`);
        } catch(e) { } finally { setLoadingAction(null); }
    };

    const handleAddAnnouncement = async () => {
        if (!newAnnouncement.trim()) return;
        setLoadingAction('announcement');
        try {
            const newItem = { id: Date.now().toString(), text: newAnnouncement, status: 'published' };
            await setDoc(doc(db, "site_content", "announcements"), { items: [...announcements, newItem] }, { merge: true });
            setNewAnnouncement('');
        } catch(e) { } finally { setLoadingAction(null); }
    };
    
    const handleDeleteAnnouncement = async (id: string) => {
        const updated = announcements.filter(a => a.id !== id);
        await setDoc(doc(db, "site_content", "announcements"), { items: updated }, { merge: true });
    };

    const handleSendNotify = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
          await addDoc(collection(db, "notifications"), { ...notification, createdAt: new Date(), from: "Admin" });
          setIsNotifyModalOpen(false);
          setNotification({ title: "", description: "" });
          alert("Broadcast sent!");
        } catch (e) { }
    };

    const handleCreateJob = async (e: React.FormEvent) => {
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
        { id: 'company-crm', icon: <Globe className="w-5 h-5"/>, label: 'Company CRM', group: 'Engagement' },
        { id: 'jobs', icon: <Briefcase className="w-5 h-5"/>, label: 'Placement Drives', group: 'Engagement' },
        { id: 'broadcast-manager', icon: <Megaphone className="w-5 h-5"/>, label: 'Broadcast Manager', group: 'Engagement' },
        { id: 'doc-verify', icon: <FileUp className="w-5 h-5"/>, label: 'Document Verification', group: 'Users', badge: 5 },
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
                     {activeTab === 'company-crm' && (
                        <div className="animate-in slide-in-from-right duration-500 text-left">
                           <div className="flex justify-between items-end mb-10">
                              <div>
                                 <h2 className="text-3xl font-black text-white mb-2">Company & Recruiter CRM</h2>
                                 <p className="text-gray-500 text-xs font-bold uppercase tracking-widest italic font-medium leading-relaxed">Manage company partnerships, recruiter portals, and historical hiring data.</p>
                              </div>
                              <button className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-lg flex items-center gap-2">
                                 <PlusSquare className="w-4 h-4" /> Add Company
                              </button>
                           </div>
                           
                           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                              <div className="p-6 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-between">
                                 <div><p className="text-[10px] font-black uppercase text-blue-400 tracking-widest mb-1">Total Partners</p><p className="text-3xl font-black text-white">42</p></div>
                                 <Globe className="w-8 h-8 text-blue-500/50" />
                              </div>
                              <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-between">
                                 <div><p className="text-[10px] font-black uppercase text-emerald-400 tracking-widest mb-1">Active Drives</p><p className="text-3xl font-black text-white">12</p></div>
                                 <Activity className="w-8 h-8 text-emerald-500/50" />
                              </div>
                              <div className="p-6 bg-purple-500/10 border border-purple-500/20 rounded-2xl flex items-center justify-between">
                                 <div><p className="text-[10px] font-black uppercase text-purple-400 tracking-widest mb-1">Past Hires</p><p className="text-3xl font-black text-white">850+</p></div>
                                 <Users className="w-8 h-8 text-purple-500/50" />
                              </div>
                           </div>
                           
                           <div className="bg-gray-950 border border-white/5 rounded-[2.5rem] overflow-hidden">
                              <table className="w-full text-left">
                                 <thead>
                                    <tr className="border-b border-white/5 bg-white/[0.02]">
                                       <th className="p-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Company / Industry</th>
                                       <th className="p-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">HR Contact</th>
                                       <th className="p-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Hiring History</th>
                                       <th className="p-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Recruiter Portal</th>
                                    </tr>
                                 </thead>
                                 <tbody>
                                    {[
                                       { id: '1', name: 'Google', ind: 'Tech / Software', hr: 'Sarah Jenkins', hires: 45, status: 'Active' },
                                       { id: '2', name: 'TCS', ind: 'IT Services', hr: 'Rahul Sharma', hires: 320, status: 'Active' },
                                       { id: '3', name: 'Deloitte', ind: 'Consulting', hr: 'Amit Patel', hires: 88, status: 'Inactive' }
                                    ].map(company => (
                                       <tr key={company.id} className="group hover:bg-white/[0.01] transition-colors border-b border-white/5 last:border-0">
                                          <td className="p-6">
                                             <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-bold text-white">{company.name[0]}</div>
                                                <div><p className="font-bold text-white text-sm">{company.name}</p><p className="text-xs text-gray-500">{company.ind}</p></div>
                                             </div>
                                          </td>
                                          <td className="p-6">
                                             <p className="text-sm font-medium text-gray-300">{company.hr}</p>
                                             <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Primary Point of Contact</p>
                                          </td>
                                          <td className="p-6">
                                             <div className="flex items-center gap-2">
                                                <div className="h-1.5 w-24 bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-emerald-500" style={{width: `${Math.min(100, company.hires/3)}%`}}></div></div>
                                                <span className="text-xs font-bold text-white">{company.hires}</span>
                                             </div>
                                          </td>
                                          <td className="p-6">
                                             <div className="flex items-center gap-3">
                                                <span className={`px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-widest ${company.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-gray-500/10 text-gray-400'}`}>{company.status}</span>
                                                <button className="text-gray-500 hover:text-white transition-colors" title="Manage Recruiter Access"><Lock className="w-4 h-4" /></button>
                                             </div>
                                          </td>
                                       </tr>
                                    ))}
                                 </tbody>
                              </table>
                           </div>
                        </div>
                     )}
                     {activeTab === 'jobs' && (
                        <div className="animate-in slide-in-from-right duration-500 text-left">
                           <div className="flex justify-between items-end mb-10">
                              <div>
                                 <h2 className="text-3xl font-black text-white mb-2">Job & Placement Management</h2>
                                 <p className="text-gray-500 text-xs font-bold uppercase tracking-widest italic font-medium leading-relaxed">Manage company drives, view applications, and track selections.</p>
                              </div>
                              <div className="flex gap-4">
                                 <button className="px-6 py-3 bg-white/5 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2">
                                    <Calendar className="w-4 h-4" /> Schedule Drive
                                 </button>
                                 <button className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-lg flex items-center gap-2">
                                    <Briefcase className="w-4 h-4" /> Post New Job
                                 </button>
                              </div>
                           </div>

                           <div className="grid gap-6">
                              {/* Mock Job Entries */}
                              {[
                                 { id: 1, title: 'Software Engineer', company: 'Google', apps: 145, shortlisted: 12 },
                                 { id: 2, title: 'Frontend Developer', company: 'Microsoft', apps: 89, shortlisted: 5 },
                                 { id: 3, title: 'Data Analyst', company: 'Amazon', apps: 210, shortlisted: 24 }
                              ].map(job => (
                                 <div key={job.id} className="p-8 bg-gray-950 border border-white/5 rounded-[2.5rem] flex flex-col md:flex-row justify-between group hover:border-emerald-500/20 transition-all gap-8">
                                    <div className="flex gap-6 w-full md:w-1/3">
                                       <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-2xl font-black text-emerald-500 shrink-0">
                                          {job.company.charAt(0)}
                                       </div>
                                       <div>
                                          <h3 className="text-xl font-bold text-white mb-1">{job.title}</h3>
                                          <p className="text-sm text-gray-500 font-medium mb-3">{job.company} • Posted 2 days ago</p>
                                          <div className="flex flex-wrap gap-2">
                                             <span className="px-2 py-1 bg-white/5 text-gray-400 rounded text-[9px] font-black uppercase tracking-widest">B.Tech CS/IT</span>
                                             <span className="px-2 py-1 bg-white/5 text-gray-400 rounded text-[9px] font-black uppercase tracking-widest">&gt; 7.0 CGPA</span>
                                          </div>
                                       </div>
                                    </div>
                                    <div className="flex-1 w-full flex items-center justify-between md:justify-end gap-4 md:gap-10">
                                       
                                       <div className="flex gap-1 md:gap-2">
                                          {['Aptitude', 'Technical', 'HR', 'Selected'].map((round, idx) => (
                                             <div key={round} className="flex flex-col items-center">
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black mb-2 ${idx <= 1 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-white/5 text-gray-600'}`}>{idx + 1}</div>
                                                <span className="text-[8px] font-black uppercase tracking-widest text-gray-500 hidden sm:block">{round}</span>
                                             </div>
                                          ))}
                                       </div>

                                       <div className="text-center px-4 md:px-8 border-l border-white/5">
                                          <p className="text-2xl font-black text-white">{job.apps}</p>
                                          <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Matched<br/>Eligible</p>
                                       </div>
                                       <button className="px-6 py-4 bg-emerald-500/10 text-emerald-400 font-black rounded-xl text-xs uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all shrink-0 h-fit">
                                          Open Pipeline
                                       </button>
                                    </div>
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
                     {activeTab === 'doc-verify' && (
                        <div className="animate-in slide-in-from-right duration-500 text-left">
                           <div className="flex justify-between items-end mb-10">
                              <div>
                                 <h2 className="text-3xl font-black text-white mb-2">Document Verification Inbox</h2>
                                 <p className="text-gray-500 text-xs font-bold uppercase tracking-widest italic font-medium leading-relaxed">Review and verify student resumes and marksheets for placement drives.</p>
                              </div>
                              <div className="flex gap-4">
                                 <select className="bg-black/20 border border-white/5 rounded-xl py-3 px-4 text-xs text-white focus:border-emerald-500 outline-none">
                                    <option>Filter: Pending</option>
                                    <option>Filter: Verified</option>
                                    <option>Filter: Rejected</option>
                                 </select>
                              </div>
                           </div>

                           <div className="grid gap-6">
                              {[
                                 { id: 1, name: 'Anjali Sharma', docType: 'B.Tech Transcript - 6th Sem', submittedAt: '2 hours ago', status: 'pending' },
                                 { id: 2, name: 'Rahul Verma', docType: 'Updated Resume V2', submittedAt: '5 hours ago', status: 'pending' },
                                 { id: 3, name: 'Priya Patel', docType: 'Class 12th Marksheet', submittedAt: '1 day ago', status: 'pending' }
                              ].map(doc => (
                                 <div key={doc.id} className="p-6 bg-gray-950 border border-amber-500/20 rounded-2xl flex items-center justify-between group hover:border-amber-500/50 transition-all">
                                    <div className="flex items-center gap-6">
                                       <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                                          <FileUp className="w-5 h-5" />
                                       </div>
                                       <div>
                                          <h3 className="font-bold text-white text-lg">{doc.name}</h3>
                                          <p className="text-sm text-gray-500"><span className="text-gray-300 font-medium">{doc.docType}</span> • Submitted {doc.submittedAt}</p>
                                       </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                       <button className="px-5 py-2.5 bg-white/5 text-white font-bold rounded-xl text-xs hover:bg-white/10 transition-all flex items-center gap-2">View Document</button>
                                       <button className="px-5 py-2.5 bg-rose-500/10 text-rose-500 font-bold rounded-xl text-xs hover:bg-rose-500 hover:text-white transition-all">Reject</button>
                                       <button className="px-5 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-xs hover:scale-105 transition-all shadow-lg flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Verify & Approve</button>
                                    </div>
                                 </div>
                              ))}
                           </div>
                        </div>
                     )}
                    {activeTab === 'manage-users' && (
                       <div className="animate-in fade-in slide-in-from-bottom-6 duration-500 text-left">
                          <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-6">
                             <div>
                                <h2 className="text-3xl font-black text-white mb-2">Registered Directory</h2>
                                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest italic">Real-time database of all platform members.</p>
                             </div>
                             <div className="flex gap-4">
                                <button className="px-6 py-2.5 bg-blue-600/10 border border-blue-500/20 text-blue-400 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2">
                                   <FileUp className="w-4 h-4" /> Bulk Import CSV
                                </button>
                                <div className="flex gap-2 p-1 bg-white/5 border border-white/5 rounded-2xl">
                                   <button onClick={() => setUserListTab('students')} className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${userListTab === 'students' ? 'bg-emerald-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}>Students ({allUsers.filter(u => u.role === 'student').length})</button>
                                   <button onClick={() => setUserListTab('faculty')} className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${userListTab === 'faculty' ? 'bg-emerald-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}>Faculty ({allUsers.filter(u => u.role === 'faculty').length})</button>
                                </div>
                             </div>
                          </div>

                          {/* Advanced Filters & Bulk Actions */}
                          <div className="flex justify-between items-center mb-6 p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                             <div className="flex gap-4">
                                <select className="bg-black/20 border border-white/5 rounded-xl py-2 px-4 text-xs text-white focus:border-emerald-500 outline-none">
                                   <option>All Departments</option>
                                   <option>B.Tech CS</option>
                                   <option>B.Tech IT</option>
                                </select>
                                <select className="bg-black/20 border border-white/5 rounded-xl py-2 px-4 text-xs text-white focus:border-emerald-500 outline-none">
                                   <option>All CGPA Ranges</option>
                                   <option>&gt; 8.0 CGPA</option>
                                   <option>&gt; 7.0 CGPA</option>
                                </select>
                             </div>
                             <div className="flex gap-3 items-center">
                                <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Bulk Actions:</span>
                                <button className="p-2 rounded-xl bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-white transition-all"><PauseCircle className="w-4 h-4" /></button>
                                <button className="p-2 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-all"><Trash2 className="w-4 h-4" /></button>
                             </div>
                          </div>

                          <div className="bg-gray-950 border border-white/5 rounded-[2.5rem] overflow-hidden">
                             <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                   <thead>
                                      <tr className="border-b border-white/5 bg-white/[0.02]">
                                         <th className="p-6"><input type="checkbox" className="w-4 h-4 rounded border-gray-600 bg-gray-900" /></th>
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
                                               <td className="p-6"><input type="checkbox" className="w-4 h-4 rounded border-gray-600 bg-gray-900" /></td>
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
                                                     <button className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-white transition-all" title="Suspend User"><PauseCircle className="w-4 h-4" /></button>
                                                     <button onClick={() => setUserToDelete(user.id)} className="p-2.5 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-all" title="Delete User"><Trash2 className="w-4 h-4" /></button>
                                                     <button className="p-2.5 rounded-xl bg-white/5 text-gray-500 hover:text-white transition-all" title="Impersonate (View As)"><Settings className="w-4 h-4" /></button>
                                                  </div>
                                               </td>
                                            </tr>
                                         ))
                                      ) : (
                                         <tr>
                                            <td colSpan={4} className="p-20 text-center text-gray-600 font-black italic uppercase tracking-widest">No users found in this directory category.</td>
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
                           </div>

                           {/* Inline Broadcast Form */}
                           <div className="p-8 bg-gray-950 border border-emerald-500/20 rounded-[2.5rem] mb-10">
                              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3"><Megaphone className="w-5 h-5 text-emerald-500" /> Create New Broadcast</h3>
                              <form onSubmit={handleSendNotify} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                 <div className="md:col-span-2">
                                    <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2 block">Announcement Title</label>
                                    <input required type="text" value={notification.title} onChange={(e) => setNotification({...notification, title: e.target.value})} className="w-full bg-black/20 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:border-emerald-500 outline-none" placeholder="e.g. Server Maintenance at 12 AM" />
                                 </div>
                                 <div className="md:col-span-2">
                                    <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2 block">Message Body</label>
                                    <textarea required rows={3} value={notification.description} onChange={(e) => setNotification({...notification, description: e.target.value})} className="w-full bg-black/20 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:border-emerald-500 outline-none" placeholder="Enter detailed message..."></textarea>
                                 </div>
                                 
                                 {/* Advanced Broadcast Settings */}
                                 <div>
                                    <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2 block">Target Audience</label>
                                    <select className="w-full bg-black/20 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:border-emerald-500 outline-none">
                                       <option>All Registered Users</option>
                                       <option>Students Only</option>
                                       <option>Faculty Only</option>
                                       <option>B.Tech CS Batch 2026</option>
                                    </select>
                                 </div>
                                 <div>
                                    <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2 block">Schedule Delivery</label>
                                    <div className="flex gap-2">
                                       <input type="datetime-local" className="w-full bg-black/20 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:border-emerald-500 outline-none" />
                                    </div>
                                 </div>
                                 
                                 <div className="md:col-span-2 flex justify-end gap-4 mt-2">
                                    <label className="flex items-center gap-2 text-sm text-gray-400 mr-auto cursor-pointer">
                                       <input type="checkbox" className="w-4 h-4 rounded border-gray-600 bg-gray-900" />
                                       Also send via Email
                                    </label>
                                    <button type="submit" className="px-8 py-4 bg-emerald-600 text-white font-black rounded-xl text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-lg flex items-center gap-2">
                                       <Zap className="w-4 h-4" /> Send Broadcast
                                    </button>
                                 </div>
                              </form>
                           </div>

                           <h3 className="text-xl font-bold text-white mb-6">Recent Broadcasts</h3>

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

                    {activeTab === 'content' && (
                        <div className="animate-in fade-in slide-in-from-bottom-6 duration-500 text-left">
                           <div className="mb-10">
                              <h2 className="text-3xl font-black text-white mb-2">Site Content Manager (CMS)</h2>
                              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest italic font-medium leading-relaxed">Update homepage sections, tickers, and content without touching code.</p>
                           </div>

                           <div className="grid gap-10">
                              {/* Hero Banner Section */}
                              <div className="p-8 bg-gray-950 border border-white/5 rounded-[2.5rem]">
                                 <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3"><Sparkles className="text-emerald-500 w-6 h-6"/> Hero Banner Content</h3>
                                 <div className="space-y-4 mb-8">
                                    <div>
                                       <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2 block">Main Headline</label>
                                       <input type="text" value={heroContent.headline} onChange={(e) => setHeroContent({...heroContent, headline: e.target.value})} className="w-full bg-black/20 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:border-emerald-500 outline-none" placeholder="e.g. Master your placement journey." />
                                    </div>
                                    <div>
                                       <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2 block">Subheadline / Description</label>
                                       <textarea value={heroContent.subheadline} onChange={(e) => setHeroContent({...heroContent, subheadline: e.target.value})} rows={3} className="w-full bg-black/20 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:border-emerald-500 outline-none" placeholder="e.g. Join 10,000+ SVSU students..."></textarea>
                                    </div>
                                 </div>
                                 <div className="flex gap-4">
                                    <button disabled={loadingAction === 'hero'} onClick={() => handleSaveHero('draft')} className="px-6 py-3 bg-gray-800 text-white font-black rounded-xl text-xs uppercase tracking-widest hover:bg-gray-700 transition-all flex items-center gap-2"><Save className="w-4 h-4"/> Save Draft</button>
                                    <button disabled={loadingAction === 'hero'} onClick={() => handleSaveHero('published')} className="px-6 py-3 bg-emerald-600 text-white font-black rounded-xl text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-lg flex items-center gap-2"><Globe className="w-4 h-4"/> Publish Live</button>
                                 </div>
                              </div>

                              {/* Ticker Section */}
                              <div className="p-8 bg-gray-950 border border-white/5 rounded-[2.5rem]">
                                 <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3"><Megaphone className="text-blue-500 w-6 h-6"/> News Ticker (Top Bar)</h3>
                                 
                                 <div className="flex gap-4 mb-8">
                                    <input type="text" value={newAnnouncement} onChange={(e) => setNewAnnouncement(e.target.value)} className="flex-1 bg-black/20 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:border-blue-500 outline-none" placeholder="Add a new announcement (e.g. Registration closes tomorrow!)" />
                                    <button disabled={loadingAction === 'announcement'} onClick={handleAddAnnouncement} className="px-6 py-3 bg-blue-600 text-white font-black rounded-xl text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-lg flex items-center gap-2">Add to Ticker</button>
                                 </div>

                                 <div className="space-y-3">
                                    {announcements.map(ann => (
                                       <div key={ann.id} className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                                          <div className="flex items-center gap-4">
                                             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                             <span className="text-sm font-medium text-gray-300">{ann.text}</span>
                                          </div>
                                          <button onClick={() => handleDeleteAnnouncement(ann.id)} className="p-2 text-gray-500 hover:text-rose-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                                       </div>
                                    ))}
                                    {announcements.length === 0 && <p className="text-gray-600 text-sm italic">No announcements live.</p>}
                                 </div>
                              </div>
                           </div>
                        </div>
                    )}

                    {activeTab === 'analytics' && (
                        <div className="animate-in fade-in slide-in-from-bottom-6 duration-500 text-left">
                           <div className="flex justify-between items-end mb-10">
                              <div>
                                 <h2 className="text-3xl font-black text-white mb-2">Detailed Analytics</h2>
                                 <p className="text-gray-500 text-xs font-bold uppercase tracking-widest italic font-medium leading-relaxed">Deep dive into platform engagement and placement funnels.</p>
                              </div>
                              <button className="px-6 py-3 bg-white/5 border border-white/10 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2">
                                 <Download className="w-4 h-4" /> Export Report
                              </button>
                           </div>

                           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                              {/* Engagement Trends */}
                              <div className="p-8 bg-gray-950 border border-white/5 rounded-[2.5rem]">
                                 <h3 className="text-xl font-bold text-white mb-6">Engagement Trends</h3>
                                 <div className="h-72 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                       <AreaChart data={engagementData}>
                                          <defs>
                                             <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                             </linearGradient>
                                          </defs>
                                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                          <XAxis dataKey="name" stroke="#ffffff50" axisLine={false} tickLine={false} />
                                          <YAxis stroke="#ffffff50" axisLine={false} tickLine={false} />
                                          <RechartsTooltip contentStyle={{ backgroundColor: '#0a0f18', borderColor: '#ffffff10', borderRadius: '12px' }} />
                                          <Area type="monotone" dataKey="active" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorActive)" />
                                       </AreaChart>
                                    </ResponsiveContainer>
                                 </div>
                              </div>

                              {/* Placement Funnel */}
                              <div className="p-8 bg-gray-950 border border-white/5 rounded-[2.5rem]">
                                 <h3 className="text-xl font-bold text-white mb-6">Placement Funnel</h3>
                                 <div className="h-72 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                       <BarChart data={funnelData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" horizontal={false} />
                                          <XAxis type="number" stroke="#ffffff50" axisLine={false} tickLine={false} />
                                          <YAxis dataKey="name" type="category" stroke="#ffffff50" axisLine={false} tickLine={false} />
                                          <RechartsTooltip cursor={{fill: '#ffffff05'}} contentStyle={{ backgroundColor: '#0a0f18', borderColor: '#ffffff10', borderRadius: '12px' }} />
                                          <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]}>
                                             {funnelData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                             ))}
                                          </Bar>
                                       </BarChart>
                                    </ResponsiveContainer>
                                 </div>
                              </div>
                           </div>
                           
                           {/* Department Breakdown */}
                           <div className="p-8 bg-gray-950 border border-white/5 rounded-[2.5rem]">
                               <h3 className="text-xl font-bold text-white mb-6">Batch & Department Breakdown</h3>
                               <div className="h-64 w-full flex justify-center">
                                  <ResponsiveContainer width="100%" height="100%">
                                     <PieChart>
                                        <Pie data={[{name: 'B.Tech CS', value: 400}, {name: 'B.Tech IT', value: 300}, {name: 'MCA', value: 200}, {name: 'BCA', value: 100}]} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                                           {COLORS.map((color, index) => <Cell key={`cell-${index}`} fill={color} />)}
                                        </Pie>
                                        <RechartsTooltip contentStyle={{ backgroundColor: '#0a0f18', borderColor: '#ffffff10', borderRadius: '12px' }} />
                                     </PieChart>
                                  </ResponsiveContainer>
                               </div>
                           </div>
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="animate-in fade-in slide-in-from-bottom-6 duration-500 text-left">
                           <div className="mb-10">
                              <h2 className="text-3xl font-black text-white mb-2">Panel Settings</h2>
                              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest italic font-medium leading-relaxed">System-level configuration and audit logs.</p>
                           </div>

                           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                              {/* Settings Forms */}
                              <div className="lg:col-span-2 space-y-8">
                                 <div className="p-8 bg-gray-950 border border-white/5 rounded-[2.5rem]">
                                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3"><Shield className="w-5 h-5 text-emerald-500" /> Admin Profile</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                       <div><label className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2 block">Name</label><input type="text" className="w-full bg-black/20 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:border-emerald-500 outline-none" defaultValue={userProfile?.name} /></div>
                                       <div><label className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2 block">Email</label><input type="email" disabled className="w-full bg-black/20 border border-white/5 rounded-xl py-3 px-4 text-sm text-gray-500 opacity-50 cursor-not-allowed" defaultValue={userProfile?.email} /></div>
                                    </div>
                                    <button className="mt-6 px-6 py-3 bg-emerald-600 text-white font-black rounded-xl text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-lg">Save Profile</button>
                                 </div>

                                 <div className="p-8 bg-gray-950 border border-white/5 rounded-[2.5rem]">
                                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3"><Lock className="w-5 h-5 text-rose-500" /> Security & Backups</h3>
                                    <div className="flex gap-4">
                                       <button className="px-6 py-4 flex-1 bg-white/5 border border-white/10 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2"><Lock className="w-4 h-4" /> Change Password</button>
                                       <button className="px-6 py-4 flex-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all flex items-center justify-center gap-2"><Download className="w-4 h-4" /> Backup Database</button>
                                    </div>
                                 </div>
                                 
                                 <div className="grid grid-cols-2 gap-8">
                                    <div className="p-8 bg-gray-950 border border-white/5 rounded-[2.5rem]">
                                       <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3"><Server className="w-5 h-5 text-cyan-500" /> System Health</h3>
                                       <div className="space-y-4">
                                          <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl"><span className="text-sm font-medium text-gray-300">Firebase Auth</span><CheckCircle2 className="w-5 h-5 text-emerald-500" /></div>
                                          <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl"><span className="text-sm font-medium text-gray-300">Firestore DB</span><CheckCircle2 className="w-5 h-5 text-emerald-500" /></div>
                                          <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl"><span className="text-sm font-medium text-gray-300">Storage</span><CheckCircle2 className="w-5 h-5 text-emerald-500" /></div>
                                       </div>
                                    </div>
                                    <div className="p-8 bg-gray-950 border border-white/5 rounded-[2.5rem] flex flex-col">
                                       <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3"><MessageSquare className="w-5 h-5 text-indigo-500" /> Feedback Inbox</h3>
                                       <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50">
                                          <MessageSquare className="w-10 h-10 mb-2 text-indigo-400" />
                                          <p className="text-xs font-bold uppercase tracking-widest">Inbox Zero</p>
                                          <p className="text-[10px] mt-1">No pending bug reports.</p>
                                       </div>
                                    </div>
                                 </div>
                              </div>

                              {/* Audit Logs */}
                              <div className="p-8 bg-gray-950 border border-white/5 rounded-[2.5rem] flex flex-col h-full max-h-[600px]">
                                 <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3"><Activity className="w-5 h-5 text-amber-500" /> Activity / Audit Log</h3>
                                 <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                                    {auditLogs.length > 0 ? auditLogs.map(log => (
                                       <div key={log.id} className="p-4 bg-white/[0.02] border border-white/5 rounded-xl border-l-2 border-l-amber-500">
                                          <p className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-1">{log.action}</p>
                                          <p className="text-[10px] text-gray-500">Target: {log.targetId}</p>
                                          <p className="text-[9px] text-gray-600 mt-2">{log.timestamp?.toDate ? log.timestamp.toDate().toLocaleString() : 'Just now'}</p>
                                       </div>
                                    )) : (
                                       <p className="text-gray-600 text-sm italic text-center py-10">No recent activity.</p>
                                    )}
                                 </div>
                              </div>
                           </div>
                        </div>
                    )}

                </div>
            </main>

            {/* DELETE CONFIRMATION MODAL */}
            <AnimatePresence>
                {userToDelete && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setUserToDelete(null)} />
                        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="relative bg-[#0a0f18] border border-white/10 p-8 rounded-[2rem] max-w-md w-full shadow-2xl">
                            <div className="w-16 h-16 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto mb-6">
                                <AlertTriangle className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-black text-white text-center mb-2">Confirm Deletion</h3>
                            <p className="text-gray-400 text-center text-sm font-medium mb-8">Are you sure you want to delete this user? This action cannot be undone and will be permanently logged in the audit trail.</p>
                            
                            <div className="flex gap-4">
                                <button onClick={() => setUserToDelete(null)} className="flex-1 py-4 bg-white/5 hover:bg-white/10 text-white font-black rounded-xl text-xs uppercase tracking-widest transition-all">Cancel</button>
                                <button disabled={loadingAction === userToDelete} onClick={confirmDeleteUser} className="flex-1 py-4 bg-rose-600 hover:bg-rose-700 text-white font-black rounded-xl text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                                    {loadingAction === userToDelete ? 'Deleting...' : 'Yes, Delete User'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
            
            {/* JOBS & NOTIFICATION MODALS (SAME AS BEFORE) */}
        </div>
    );
}
