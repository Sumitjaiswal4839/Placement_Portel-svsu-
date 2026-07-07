import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { 
  Menu, X, Search, Bell, User, 
  ChevronDown, Code2, Briefcase, 
  Trophy, Users, Sparkles, GraduationCap,
  Shield, Terminal, Layout, Rocket, Sun, Moon, Home, ChevronRight
} from 'lucide-react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isDarkMode, toggleTheme } = useTheme();

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: any) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const navLinks = [
    { 
      name: 'Home', 
      icon: <Home className="w-4 h-4" />, 
      path: '/' 
    },
    { 
      name: 'Preparation', 
      icon: <Rocket className="w-4 h-4" />, 
      path: '/preparation' 
    },
    { 
      name: 'Practice', 
      icon: <Code2 className="w-4 h-4" />, 
      items: [
        { name: 'Python Masterclass', desc: 'From basics to advanced web dev' },
        { name: 'Java Odyssey', desc: 'Core Java & Spring Boot' },
        { name: 'DSA Roadmap', desc: 'Crack Google, Meta interviews' },
        { name: 'SQL & Database', desc: 'Advanced query optimization' }
      ] 
    },
    { 
      name: 'Opportunities', 
      icon: <Briefcase className="w-4 h-4" />, 
      path: '/opportunities'
    },
    { 
      name: 'Resources', 
      icon: <Layout className="w-4 h-4" />, 
      items: [
        { name: 'Free E-Books', desc: 'Downloadable tech guides' },
        { name: 'SVSU News', desc: 'University updates' },
        { name: 'Interview Q&A', desc: 'Topic-wise detailed solutions' }
      ] 
    },
  ];

  return (
    <nav className={`fixed w-full top-[38px] z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 dark:bg-gray-950/90 backdrop-blur-xl border-b border-slate-200 dark:border-white/5 py-3 shadow-md dark:shadow-xl' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center text-white font-black text-2xl shadow-md group-hover:rotate-6 transition-all duration-500">
            PA
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white leading-none">
              Prep<span className="text-emerald-500">AI</span>
            </span>
            <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest leading-none mt-1">SVSU Exclusive</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              {link.path ? (
                <Link
                  to={link.path}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-[13px] font-black tracking-tight transition-all duration-300 ${location.pathname === link.path ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'text-slate-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-white/5'}`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              ) : (
                <div 
                  onMouseEnter={() => setActiveDropdown(link.name as any)}
                  className="relative"
                >
                  <button
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-[13px] font-black tracking-tight transition-all duration-300 ${activeDropdown === link.name ? 'bg-slate-100 dark:bg-white/10 text-emerald-600 dark:text-emerald-400' : 'text-slate-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-white/5'}`}
                  >
                    {link.icon}
                    {link.name}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-500 ${activeDropdown === link.name ? 'rotate-180 text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-gray-500'}`} />
                  </button>

                  {/* Enhanced Megamenu */}
                  {activeDropdown === link.name && (
                    <div 
                      onMouseLeave={() => setActiveDropdown(null)}
                      className="absolute top-full left-0 mt-3 w-80 p-3 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[2rem] shadow-2xl animate-in fade-in slide-in-from-top-4 duration-500 z-50"
                    >
                      <div className="bg-slate-50 dark:bg-gray-950 rounded-[1.5rem] p-2 flex flex-col gap-1 border border-slate-100 dark:border-white/5">
                        {link.items?.map((item) => (
                          <Link 
                            key={item.name} 
                            to="#" 
                            className="p-4 rounded-2xl hover:bg-white dark:hover:bg-gray-900 hover:shadow-sm transition-all border border-transparent hover:border-slate-200 dark:hover:border-white/10 group/item"
                          >
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-black text-slate-800 dark:text-gray-200 group-hover/item:text-emerald-600 dark:group-hover/item:text-emerald-400 transition-colors uppercase tracking-tight">{item.name}</span>
                                <ChevronRight className="w-4 h-4 text-slate-400 dark:text-gray-600 group-hover/item:text-emerald-500 dark:group-hover/item:text-emerald-400 transition-all group-hover/item:translate-x-1" />
                            </div>
                            <p className="text-[10px] text-slate-500 dark:text-gray-500 font-bold group-hover/item:text-slate-600 dark:group-hover/item:text-gray-400 leading-tight">{item.desc}</p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          <div className="hidden xl:flex items-center gap-3 px-4 py-2.5 bg-slate-100 dark:bg-gray-900 border border-slate-200 dark:border-white/10 rounded-2xl text-slate-500 dark:text-gray-400 focus-within:text-emerald-600 dark:focus-within:text-emerald-400 focus-within:border-emerald-300 dark:focus-within:border-emerald-500/50 focus-within:bg-white dark:focus-within:bg-gray-950 focus-within:shadow-sm transition-all duration-500 group">
            <Search className="w-4 h-4 group-focus-within:scale-110 transition-transform" />
            <input 
              type="text" 
              placeholder="Search SVSU resources..." 
              className="bg-transparent border-none outline-none text-xs font-bold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-600 w-44"
            />
          </div>

          <button onClick={toggleTheme} className="relative w-11 h-11 flex items-center justify-center rounded-2xl bg-white dark:bg-gray-900 border border-slate-200 dark:border-white/10 shadow-sm text-slate-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-white/5 hover:border-emerald-200 transition-all duration-300">
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* User Integration */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setActiveDropdown(activeDropdown === 'user' ? null : 'user' as any)}
              className="group flex items-center gap-3 pl-2 pr-5 py-2 bg-white dark:bg-gray-900 hover:bg-slate-50 dark:hover:bg-white/5 rounded-full border border-slate-200 dark:border-white/10 transition-all duration-500 shadow-sm hover:shadow-md"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition-transform">
                <User className="w-4.5 h-4.5" />
              </div>
              <div className="flex flex-col items-start">
                <span className="text-[11px] font-black text-slate-700 dark:text-gray-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors uppercase tracking-tight">Login</span>
                <span className="text-[8px] font-black text-slate-400 dark:text-gray-500 uppercase tracking-widest leading-none">Console</span>
              </div>
            </button>

            {activeDropdown === 'user' && (
              <div className="absolute right-0 mt-5 w-72 p-1.5 bg-white dark:bg-gray-900 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[2.5rem] shadow-2xl z-[70] animate-in fade-in zoom-in-95 duration-500">
                <div className="bg-slate-50 dark:bg-gray-950 rounded-[2rem] p-3 flex flex-col space-y-1.5 border border-slate-100 dark:border-white/5">
                  <Link to="/student" className="flex items-center gap-4 px-5 py-4 rounded-[1.5rem] hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:shadow-sm border border-transparent hover:border-blue-100 dark:hover:border-blue-500/20 group transition-all duration-500">
                    <div className="w-11 h-11 rounded-2xl bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-slate-800 dark:text-gray-200 group-hover:text-blue-700 dark:group-hover:text-blue-400 uppercase tracking-tight">Student Portal</div>
                      <div className="text-[10px] text-slate-500 dark:text-gray-500 font-bold group-hover:text-blue-500 dark:group-hover:text-blue-500 uppercase tracking-widest">SVSU Dashboard</div>
                    </div>
                  </Link>

                  <Link to="/faculty" className="flex items-center gap-4 px-5 py-4 rounded-[1.5rem] hover:bg-purple-50 dark:hover:bg-purple-500/10 hover:shadow-sm border border-transparent hover:border-purple-100 dark:hover:border-purple-500/20 group transition-all duration-500">
                    <div className="w-11 h-11 rounded-2xl bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-all">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-slate-800 dark:text-gray-200 group-hover:text-purple-700 dark:group-hover:text-purple-400 uppercase tracking-tight">Faculty Portal</div>
                      <div className="text-[10px] text-slate-500 dark:text-gray-500 font-bold group-hover:text-purple-500 dark:group-hover:text-purple-500 uppercase tracking-widest">Global Admin</div>
                    </div>
                  </Link>

                  <div className="h-px bg-slate-200 dark:bg-white/10 mx-6 my-2"></div>

                  <Link to="/admin" className="flex items-center gap-4 px-5 py-4 rounded-[1.5rem] hover:bg-rose-50 dark:hover:bg-rose-500/10 hover:shadow-sm border border-transparent hover:border-rose-100 dark:hover:border-rose-500/20 group transition-all duration-500">
                    <div className="w-11 h-11 rounded-2xl bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-all">
                      <Shield className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-slate-800 dark:text-gray-200 group-hover:text-rose-700 dark:group-hover:text-rose-400 uppercase tracking-tight">System Controls</div>
                      <div className="text-[10px] text-slate-500 dark:text-gray-500 font-bold group-hover:text-rose-500 dark:group-hover:text-rose-500 uppercase tracking-widest">Root Admin</div>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-2xl bg-white dark:bg-gray-900 border border-slate-200 dark:border-white/10 shadow-sm text-slate-700 dark:text-gray-300 z-[80]"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-white/98 dark:bg-gray-950/98 backdrop-blur-3xl z-[70] p-8 pt-32 animate-in fade-in slide-in-from-right duration-500 flex flex-col">
          <div className="flex-1 space-y-10">
            {navLinks.map((link) => (
              <div key={link.name} className="space-y-5">
                <div className="flex items-center gap-4 text-emerald-600 dark:text-emerald-400 font-black uppercase tracking-[0.2em] text-xs px-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center">{link.icon}</div>
                  {link.name}
                </div>
                {link.path ? (
                  <Link to={link.path} className="block text-2xl font-black text-slate-800 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 px-12 italic">
                    Open Hub
                  </Link>
                ) : (
                  <div className="grid gap-6 px-12">
                    {link.items?.map((item) => (
                      <Link key={item.name} to="#" className="flex flex-col group/mob">
                        <span className="text-xl font-black text-slate-700 dark:text-gray-200 group-hover/mob:text-emerald-600 dark:group-hover/mob:text-emerald-400 transition-colors uppercase tracking-tighter">{item.name}</span>
                        <span className="text-[9px] text-slate-400 dark:text-gray-500 font-bold uppercase tracking-widest">{item.desc}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col gap-4">
             <Link to="/student" className="p-5 bg-blue-600 text-white font-black rounded-3xl text-center uppercase tracking-widest text-xs shadow-md shadow-blue-600/20">Student Console</Link>
             <Link to="/faculty" className="p-5 bg-purple-600 text-white font-black rounded-3xl text-center uppercase tracking-widest text-xs shadow-md shadow-purple-600/20">Faculty Console</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
