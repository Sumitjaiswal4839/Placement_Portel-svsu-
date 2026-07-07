import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, Users, Trophy, Star, Shield, 
  Building2, Zap, Briefcase, Search, Globe, 
  ArrowRight, Menu, X, Rocket, Map, Sun, Moon,
  BookOpen, Play, Award, Cpu, Code2, Terminal, Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { collection, query, orderBy, limit, onSnapshot, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import Footer from '../components/Footer';

interface Job {
  id: string;
  [key: string]: any;
}

export default function HomePage() {
  const { userProfile } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('practice');
  const [liveJobs, setLiveJobs] = useState<Job[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // CMS State
  const [heroContent, setHeroContent] = useState({
    headline: "Unlock Your Future Career.",
    subheadline: "From coding practice to placement prep, we bridge the gap between classroom and cabin. Join 500k+ students building the future."
  });

  useEffect(() => {
    // Dynamic Jobs Listener
    const q = query(collection(db, "jobs"), orderBy("createdAt", "desc"), limit(6));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setLiveJobs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job)));
    }, (error) => {
      console.error("Firestore connection error: ", error);
    });

    // CMS Listener
    const unsubHero = onSnapshot(doc(db, "site_content", "hero"), (docSnap) => {
      if (docSnap.exists() && docSnap.data().status === 'published') {
        const data = docSnap.data();
        if (data.headline || data.subheadline) {
          setHeroContent({
            headline: data.headline || "Unlock Your Future Career.",
            subheadline: data.subheadline || "From coding practice to placement prep, we bridge the gap between classroom and cabin."
          });
        }
      }
    });

    return () => { unsubscribe(); unsubHero(); };
  }, []);

  return (
    <div className="bg-slate-50 dark:bg-[#05080a] text-slate-900 dark:text-white min-h-screen font-sans selection:bg-emerald-500/30 font-['Outfit'] overflow-x-hidden transition-colors duration-500">
      
      {/* 
        PREMIUM HERO SECTION 
      */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
        <div className="container mx-auto px-6 z-10 grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-left"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-8 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm font-medium shadow-md"
            >
              <Sparkles className="w-4 h-4 text-emerald-500 animate-pulse" />
              <span className="text-slate-600 dark:text-gray-300">The Ultimate Engineering Engagement Platform</span>
              <div className="w-px h-4 bg-slate-300 dark:bg-white/20 mx-1"></div>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">New v2.0 Live</span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.95] tracking-tight mb-8 text-slate-900 dark:text-white">
              {heroContent.headline}
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 dark:text-gray-400 mb-12 font-medium leading-relaxed max-w-xl">
              {heroContent.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/student" className="group relative flex items-center justify-center px-10 py-5 font-bold text-white transition-all duration-500 bg-emerald-600 rounded-2xl hover:bg-emerald-700 hover:scale-[1.02] shadow-[0_20px_40px_-15px_rgba(16,185,129,0.4)]">
                <span className="relative flex items-center gap-3">Get Started Free <Rocket className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></span>
              </Link>
              <Link to="/technologies" className="inline-flex items-center justify-center px-10 py-5 font-bold text-slate-700 dark:text-gray-200 transition-all duration-300 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm rounded-2xl hover:bg-slate-50 dark:hover:bg-white/10 group">
                Explore Paths <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Quick Portal Switcher for Faculty/Admin */}
            <div className="mt-8 flex items-center gap-6 text-sm">
              <span className="text-slate-500 dark:text-gray-500 font-bold tracking-tight">Accessing from a college?</span>
              <div className="flex gap-4">
                <Link to="/faculty" className="text-slate-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-extrabold transition-all border-b border-transparent hover:border-emerald-500/50">Faculty Portal</Link>
                <div className="w-px h-3 bg-slate-300 dark:bg-white/20"></div>
                <Link to="/admin" className="text-slate-600 dark:text-gray-400 hover:text-rose-500 dark:hover:text-rose-400 font-extrabold transition-all border-b border-transparent hover:border-rose-500/50">Admin Panel</Link>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-16 flex items-center gap-12 text-sm text-slate-500 dark:text-gray-400 font-medium">
              <div className="flex flex-col">
                <span className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">1.2M+</span>
                <span className="font-bold">Code Submissions</span>
              </div>
              <div className="w-px h-10 bg-slate-300 dark:bg-white/10"></div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">850+</span>
                <span className="font-bold">Hiring Partners</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Visuals / Interactive Terminal */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            {/* Terminal Mockup */}
            <div className="relative z-20 w-full aspect-square max-w-2xl bg-white/90 dark:bg-[#0a0f18]/90 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] dark:shadow-[0_0_80px_rgba(16,185,129,0.1)] overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 dark:from-emerald-900/10 to-transparent pointer-events-none"></div>
              
              <div className="p-8 border-b border-slate-100 dark:border-white/5 flex items-center justify-between bg-slate-50 dark:bg-[#060a10]">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                </div>
                <div className="text-xs font-mono font-bold text-slate-500 dark:text-gray-500 flex items-center gap-2">
                  <Terminal className="w-3 h-3" /> prep-ai --version 2.0.4
                </div>
              </div>

              <div className="p-10 font-mono font-bold text-sm space-y-4">
                <div className="flex gap-3">
                  <span className="text-emerald-500">$</span>
                  <span className="text-slate-700 dark:text-gray-300">prep-ai login --student</span>
                </div>
                <div className="text-teal-600 dark:text-teal-400">Successfully authenticated User...</div>
                <div className="flex gap-3">
                  <span className="text-emerald-500">$</span>
                  <span className="text-slate-700 dark:text-gray-300">prep-ai status --check-goals</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 shadow-sm space-y-2">
                    <div className="text-xs text-slate-400 dark:text-gray-500 uppercase font-black">Preparation Score</div>
                    <div className="text-2xl font-black text-emerald-500">92%</div>
                    <div className="w-full bg-slate-100 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: '92%' }} className="h-full bg-emerald-500" />
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 shadow-sm space-y-2">
                    <div className="text-xs text-slate-400 dark:text-gray-500 uppercase font-black">Coding Streak</div>
                    <div className="text-2xl font-black text-rose-500">14 Days</div>
                    <div className="flex -space-x-2">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-6 h-6 rounded-full border-2 border-white dark:border-[#0a0f18] bg-rose-100 dark:bg-rose-500/20 flex items-center justify-center">
                          <Zap className="w-3 h-3 text-rose-500 dark:text-rose-400" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Floating Action Card */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute bottom-8 right-8 p-6 bg-white/90 dark:bg-[#0a0f18]/90 backdrop-blur-2xl border border-slate-200 dark:border-emerald-500/20 rounded-3xl shadow-xl z-30 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-teal-500 flex items-center justify-center shadow-lg shadow-teal-500/40">
                    <Trophy className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-black text-slate-800 dark:text-white">Daily Challenge</div>
                    <div className="text-xs text-teal-600 dark:text-teal-400 font-bold">+500 XP Available</div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Background Glows */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-teal-400/20 dark:bg-teal-500/20 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen animate-pulse"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-400/20 dark:bg-emerald-500/20 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen animate-pulse delay-2000"></div>
          </motion.div>
        </div>
      </section>

      {/* 
        MAIN CONTENT: PRACTICE & CERTIFY
      */}
      <section className="py-24 relative overflow-hidden bg-white dark:bg-[#060a10] border-y border-slate-100 dark:border-white/5 transition-colors duration-500">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 text-xs font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-4">
                Skill over pedigree
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-6 text-slate-900 dark:text-white">
                Prepare for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-500">Battlefield.</span>
              </h2>
              <p className="text-slate-600 dark:text-gray-400 font-medium text-lg">
                Industry-tested paths designed to take you from a curious coder to a certified professional.
              </p>
            </div>
            <div className="flex gap-2 bg-slate-50 dark:bg-gray-950 p-1 rounded-2xl border border-slate-200 dark:border-white/10">
              {['practice', 'certify', 'compete'].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-all ${activeTab === tab ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20' : 'text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatePresence mode='wait'>
              {[1, 2, 3, 4].map((i) => (
                <motion.div 
                  key={`${activeTab}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-8 bg-white dark:bg-[#0a0f18] border border-slate-200 dark:border-white/5 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:border-emerald-200 dark:hover:border-emerald-500/30 hover:bg-emerald-50/50 dark:hover:bg-emerald-500/5 transition-all duration-500 cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-6 opacity-[0.03] dark:opacity-[0.02] group-hover:opacity-10 transition-opacity">
                    <Code2 className="w-24 h-24 dark:text-white" />
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-500/20 group-hover:border-emerald-200 transition-all duration-500">
                    {i === 1 ? <Terminal className="text-emerald-500" /> : i === 2 ? <Cpu className="text-cyan-500" /> : i === 3 ? <Globe className="text-rose-500" /> : <Shield className="text-amber-500" />}
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {i === 1 ? 'Data Structures' : i === 2 ? 'Java Masterclass' : i === 3 ? 'React UI/UX' : 'SQL Advanced'}
                  </h3>
                  <p className="text-slate-600 dark:text-gray-400 font-medium text-sm leading-relaxed mb-8">
                    Master the core concepts with 150+ handcoded problems and case studies.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-slate-400 dark:text-gray-500 flex items-center gap-1.5 uppercase tracking-wide">
                       <Users className="w-3 h-3" /> 12k Learning
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 dark:text-gray-600 group-hover:text-emerald-500 transition-all" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 
        OPPORTUNITIES: JOBS & INTERNSHIPS
      */}
      <section className="py-24 bg-slate-50 dark:bg-[#05080a] relative transition-colors duration-500">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4 flex items-center gap-4">
                <Briefcase className="w-10 h-10 text-emerald-500" /> Latest Opportunities
              </h2>
              <p className="text-slate-600 dark:text-gray-400 font-medium text-lg">Curated jobs and internships for the ambitious.</p>
            </div>
            <Link to="#" className="px-6 py-2 rounded-xl bg-white dark:bg-gray-900 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-gray-300 shadow-sm text-sm font-bold hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
              View All Openings
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {liveJobs.length > 0 ? liveJobs.map((job) => (
              <div key={job.id} className="group p-8 bg-white dark:bg-[#0a0f18] border border-slate-200 dark:border-white/5 shadow-sm rounded-3xl hover:border-emerald-300 dark:hover:border-emerald-500/30 hover:shadow-xl transition-all duration-500 relative">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-white/5 flex items-center justify-center p-3 shadow-sm border border-slate-100 dark:border-white/10 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-500/10 transition-colors">
                    <div className="text-slate-800 dark:text-white font-black text-2xl">{job.company.charAt(0)}</div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest border border-emerald-100 dark:border-emerald-500/20">
                      {job.type}
                    </span>
                    <span className="text-slate-400 dark:text-gray-500 text-[10px] font-bold">Live</span>
                  </div>
                </div>

                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors lowercase first-letter:uppercase">
                  {job.title}
                </h3>
                <p className="text-slate-600 dark:text-gray-400 font-bold mb-6">{job.company} • {job.location}</p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {job.skills?.split(',').map(skill => (
                    <span key={skill} className="px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-lg border border-slate-200 dark:border-white/10 text-[10px] font-bold text-slate-600 dark:text-gray-400">
                      {skill.trim()}
                    </span>
                  )) || null}
                </div>

                <div className="flex items-center justify-between pt-8 border-t border-slate-100 dark:border-white/5">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 dark:text-gray-500 font-black uppercase tracking-widest">Stipend</span>
                    <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 truncate">{job.stipend}</span>
                  </div>
                  <button className="px-8 py-3 bg-slate-50 dark:bg-white/5 hover:bg-emerald-600 dark:hover:bg-emerald-600 text-slate-700 dark:text-gray-300 hover:text-white font-bold rounded-2xl border border-slate-200 dark:border-white/10 hover:border-emerald-600 transition-all hover:scale-[1.05] hover:shadow-lg hover:shadow-emerald-600/20">
                    Apply Now
                  </button>
                </div>
              </div>
            )) : (
              // Empty State
              <div className="col-span-full py-20 text-center bg-white dark:bg-[#0a0f18] border-2 border-dashed border-slate-200 dark:border-white/10 rounded-3xl">
                  <Briefcase className="w-16 h-16 mx-auto mb-4 opacity-20 text-slate-800 dark:text-white" />
                  <p className="text-slate-500 dark:text-gray-500 font-black italic tracking-widest uppercase text-sm">Waiting for opportunities to be posted...</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 
        GAMIFICATION: LEADERBOARD 
      */}
      <section className="py-24 relative bg-white dark:bg-[#060a10] transition-colors duration-500">
        <div className="container mx-auto px-6">
          <div className="bg-slate-900 dark:bg-gray-950 border border-slate-800 dark:border-white/5 rounded-[4rem] p-12 lg:p-20 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-amber-500/20 blur-[120px] rounded-full"></div>
            
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-sm font-black uppercase tracking-widest mb-8">
                  <Trophy className="w-5 h-5 fill-amber-500" /> League of Excellence
                </div>
                <h2 className="text-5xl md:text-6xl font-black text-white mb-8 leading-[1.1]">
                  Learn. Compete. <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Win Rewards.</span>
                </h2>
                <p className="text-slate-300 dark:text-gray-400 font-medium text-xl leading-relaxed mb-12">
                  Maintain daily streaks, climb the ranks, and unlock exclusive rewards from our brand partners. 
                  Knowledge is the currency here.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <div className="text-3xl font-black text-white">50k+</div>
                    <div className="text-sm text-slate-400 font-bold uppercase tracking-widest">Active Learners</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-black text-white">₹5M+</div>
                    <div className="text-sm text-slate-400 font-bold uppercase tracking-widest">Rewards Distributed</div>
                  </div>
                </div>
                <button className="mt-12 px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl text-white font-black hover:scale-[1.05] transition-all shadow-2xl shadow-orange-500/30">
                  Join the League
                </button>
              </div>

              <div className="space-y-4">
                {[
                  { rank: 1, name: 'Satyarth Dwivedi', xp: '124,500', icon: '👑' },
                  { rank: 2, name: 'Anubhav Sharma', xp: '98,200', icon: '🔥' },
                  { rank: 3, name: 'Priya Singh', xp: '87,900', icon: '💎' }
                ].map((user) => (
                  <div key={user.rank} className="flex items-center justify-between p-6 bg-white/10 dark:bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md hover:bg-white/20 dark:hover:bg-white/10 transition-all cursor-default group">
                    <div className="flex items-center gap-6">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl ${user.rank === 1 ? 'bg-amber-400 text-slate-900' : user.rank === 2 ? 'bg-slate-300 text-slate-900' : 'bg-orange-400 text-slate-900'}`}>
                        {user.rank}
                      </div>
                      <div>
                        <div className="font-bold text-lg text-white group-hover:text-amber-300 transition-colors">{user.name}</div>
                        <div className="text-xs text-slate-400 font-medium">Top {user.rank === 1 ? '0.1' : user.rank * 2}% of all learners</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-black text-white">{user.xp} <span className="text-amber-400">XP</span></div>
                      <div className="text-2xl">{user.icon}</div>
                    </div>
                  </div>
                ))}
                <div className="text-center pt-4">
                  <Link to="#" className="text-slate-400 text-sm font-bold hover:text-white transition-colors">View Pull Leaderboard →</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 
        FEATURES GRID
      */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {[
            { title: 'AI Resume Scanner', desc: 'Is your resume ATS friendly? Get instant feedback and score.', icon: <Search className="text-emerald-500" /> },
            { title: 'Live Mentorship', desc: 'Book 1-on-1 sessions with engineers from top tech companies.', icon: <Users className="text-cyan-500" /> },
            { title: 'Mock Interviews', desc: 'Simulate real interview environments with AI or real mentors.', icon: <Terminal className="text-rose-500" /> },
            { title: 'Verified Profiles', desc: 'Stand out to recruiters with a verified skills portfolio.', icon: <Shield className="text-amber-500" /> },
            { title: 'Company Tracks', desc: 'Specific prep kits for companies like TCS, Infosys, and Google.', icon: <Building2 className="text-blue-500" /> },
            { title: 'Community', desc: 'Join 100+ interest-based communities and learn together.', icon: <Globe className="text-fuchsia-500" /> },
          ].map((feat, i) => (
            <div key={i} className="group p-8 bg-slate-50 dark:bg-[#0a0f18] rounded-[2.5rem] border border-slate-100 dark:border-white/5 hover:border-emerald-200 dark:hover:border-emerald-500/30 hover:bg-white dark:hover:bg-white/5 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-500/10 group-hover:border-emerald-200 transition-all duration-300 text-slate-500 dark:text-gray-400">
                {feat.icon}
              </div>
              <h4 className="text-xl font-black text-slate-900 dark:text-white mb-3">{feat.title}</h4>
              <p className="text-slate-600 dark:text-gray-400 font-medium leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 
        CTA SECTION 
      */}
      <section className="py-24 container mx-auto px-6">
        <div className="relative p-12 md:p-24 rounded-[4rem] bg-emerald-600 overflow-hidden text-center flex flex-col items-center shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 opacity-90"></div>
          <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white rounded-full animate-ping [animation-duration:8s]"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white rounded-full animate-ping [animation-duration:12s]"></div>
          </div>
          
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
              Ready to code your <br /> own success?
            </h2>
            <p className="text-emerald-50 font-bold text-xl md:text-2xl mb-12 opacity-90">
              Join the thousands who have already transformed their careers through PrepAI. 
              The future waits for no one.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/student" className="px-12 py-5 bg-white text-emerald-700 font-black rounded-2xl text-lg hover:scale-[1.05] hover:shadow-xl transition-all">
                Get Started Now
              </Link>
              <Link to="/contact" className="px-12 py-5 bg-emerald-800/40 text-white font-black rounded-2xl text-lg border border-white/30 backdrop-blur-md hover:bg-emerald-800/60 transition-all">
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
