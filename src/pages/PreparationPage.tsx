import { motion } from 'framer-motion';
import { 
  Code2, 
  FileText, 
  ChevronRight,
  Brain,
  Zap,
  Target,
  Trophy
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const categories = [
  {
    title: "Aptitude",
    icon: <Brain className="w-6 h-6 text-purple-400" />,
    description: "Master quantitative, logical, and verbal reasoning skills.",
    links: [
      { name: "Quantitative Aptitude", path: "/aptitude/quantitative" },
      { name: "Logical Reasoning", path: "/aptitude/logical" },
      { name: "Verbal Ability", path: "/aptitude/verbal" },
      { name: "Data Interpretation", path: "/aptitude/di" }
    ],
    color: "from-purple-500/20 to-indigo-500/20"
  },
  {
    title: "Programming",
    icon: <Code2 className="w-6 h-6 text-emerald-400" />,
    description: "Practice coding and master technical assessments.",
    links: [
      { name: "Coding Exercises", path: "/programming/exercises" },
      { name: "Technical MCQs", path: "/programming/mcqs" },
      { name: "DSA Questions", path: "/programming/dsa" },
      { name: "SQL Practice", path: "/programming/sql" }
    ],
    color: "from-emerald-500/20 to-teal-500/20"
  },
  {
    title: "Interview Prep",
    icon: <FileText className="w-6 h-6 text-rose-400" />,
    description: "Prepare for HR and technical interview rounds.",
    links: [
      { name: "Company Specific", path: "/interviews/company" },
      { name: "HR Interview Q&A", path: "/interviews/hr" },
      { name: "Technical Interview", path: "/interviews/technical" },
      { name: "Resume Guide", path: "/interviews/resume" }
    ],
    color: "from-rose-500/20 to-pink-500/20"
  },
  {
    title: "Exams & Certs",
    icon: <Trophy className="w-6 h-6 text-amber-400" />,
    description: "Prepare for major hiring exams like TCS NQT, AMCAT.",
    links: [
      { name: "TCS NQT Prep", path: "/exams/tcs-nqt" },
      { name: "Accenture Mock", path: "/exams/accenture" },
      { name: "Infosys Cert", path: "/exams/infosys" },
      { name: "Wipro WILP", path: "/exams/wipro" }
    ],
    color: "from-amber-500/20 to-orange-500/20"
  }
];

export default function PreparationPage() {
  return (
    <div className="bg-[#05080a] text-white min-h-screen font-['Outfit'] pt-24">
      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold mb-6">
            <Zap className="w-4 h-4" /> Comprehensive Preparation Hub
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6">
            Get <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Placement Ready</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">
            Everything you need to crack your dream job. From basic aptitude to complex DSA and real interview simulations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-24">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`p-8 rounded-[2.5rem] bg-gray-950 border border-white/5 hover:border-emerald-500/30 transition-all duration-500 group relative overflow-hidden`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}></div>
              
              <div className="flex items-start justify-between mb-8">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500">
                  {cat.icon}
                </div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest bg-white/5 px-4 py-1.5 rounded-full border border-white/5">
                  Premium Resource
                </div>
              </div>

              <h2 className="text-3xl font-bold mb-4 group-hover:text-emerald-400 transition-colors">
                {cat.title}
              </h2>
              <p className="text-gray-400 mb-8 max-w-md">
                {cat.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {cat.links.map(link => (
                  <Link 
                    key={link.name} 
                    to={link.path}
                    className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-emerald-500 group/link transition-all"
                  >
                    <span className="text-sm font-bold text-gray-300 group-hover/link:text-white transition-colors">{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover/link:text-white transition-transform group-hover/link:translate-x-1" />
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trending Section Overlay */}
        <section className="pb-24">
           <div className="flex items-center gap-4 mb-12">
             <Target className="w-8 h-8 text-rose-500" />
             <h2 className="text-3xl font-black">Trending Now</h2>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             {['TCS Interview Questions', 'Python MCQs', 'DSA Roadmap', 'Wipro WILP Prep'].map((item, i) => (
               <div key={i} className="p-6 bg-white/5 border border-white/5 rounded-3xl hover:bg-white/10 transition-all cursor-pointer text-center group">
                 <div className="text-emerald-400 font-bold mb-2 group-hover:scale-110 transition-transform">#0{i+1}</div>
                 <div className="font-bold text-gray-300 group-hover:text-white">{item}</div>
               </div>
             ))}
           </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
