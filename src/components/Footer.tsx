import { Link } from 'react-router-dom';
import { 
  Github, Linkedin, Twitter, Youtube, 
  Instagram, Mail, Phone, MapPin, 
  ShieldCheck, ArrowRight, Download,
  Smartphone, ExternalLink, GraduationCap,
  Globe, Briefcase, Zap, Heart
} from 'lucide-react';

const footerLinks = [
  {
    title: "The Ecosystem",
    links: [
      { name: "SVSU Portal", path: "/student" },
      { name: "Faculty Access", path: "/faculty" },
      { name: "Preparation Hub", path: "/preparation" },
      { name: "Practice Arena", path: "/practice" },
      { name: "Job Drives", path: "/jobs" }
    ]
  },
  {
    title: "Preparation",
    links: [
      { name: "Python Masterclass", path: "#" },
      { name: "Java Odyssey", path: "#" },
      { name: "DSA Roadmap", path: "#" },
      { name: "SQL Practice", path: "#" },
      { name: "Aptitude Pro", path: "#" }
    ]
  },
  {
    title: "Opportunities",
    links: [
      { name: "TCS Ninja / Digital", path: "#" },
      { name: "Wipro WILP", path: "#" },
      { name: "Infosys Cert", path: "#" },
      { name: "Off-Campus Alerts", path: "#" },
      { name: "Internship Postings", path: "#" }
    ]
  }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#05080a] pt-24 pb-12 overflow-hidden border-t border-white/5">
      {/* Decorative Glows */}
      <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
          
          {/* Brand Identity */}
          <div className="lg:col-span-4 space-y-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform">
                PA
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black tracking-tighter text-white">
                  Prep<span className="text-emerald-400">AI</span>
                </span>
                <span className="text-[10px] font-black text-emerald-500/80 uppercase tracking-widest leading-none mt-1">SVSU PRIME ACCESS</span>
              </div>
            </Link>
            
            <p className="text-gray-500 text-lg font-medium leading-relaxed max-w-sm">
              The ultimate 100% FREE preparation ecosystem curated exclusively for <span className="text-emerald-400">SVSU students</span>. Bridgining the gap between classroom and cabin.
            </p>

            <div className="flex items-center gap-4">
              <a href="#" className="w-11 h-11 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-gray-400 hover:bg-emerald-500 hover:text-white transition-all duration-500">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-11 h-11 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-gray-400 hover:bg-emerald-500 hover:text-white transition-all duration-500">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-11 h-11 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-gray-400 hover:bg-emerald-500 hover:text-white transition-all duration-500">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-11 h-11 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-gray-400 hover:bg-rose-500 hover:text-white transition-all duration-500">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* SVSU Quick Links */}
          <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-12">
            {footerLinks.map((section) => (
              <div key={section.title} className="space-y-6 text-left">
                <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] italic">{section.title}</h4>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        to={link.path} 
                        className="text-gray-500 hover:text-emerald-400 font-bold transition-all flex items-center gap-2 group"
                      >
                        <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-emerald-500" />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact Hub */}
          <div className="lg:col-span-2 space-y-8 text-left">
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] italic">Contact Hub</h4>
            <div className="space-y-6">
              <div className="flex gap-4">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Support</span>
                  <a href="mailto:svsu@prepai.com" className="text-gray-300 font-bold hover:text-emerald-400 transition-colors">svsu@prepai.com</a>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Call SVSU Desk</span>
                  <a href="tel:+919319772294" className="text-gray-300 font-bold hover:text-emerald-400 transition-colors">+91-9319772294</a>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Campus</span>
                  <span className="text-gray-300 font-bold">Main Campus, SVSU</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
             <p className="text-gray-600 font-bold uppercase tracking-widest text-[9px]">
               Designed with <Heart className="w-3 h-3 inline-block text-rose-500 mx-1 mb-0.5 fill-rose-500" /> for SVSU Students
             </p>
             <p className="text-gray-700 font-black text-[9px] mt-1 uppercase tracking-tighter">Copyright © {currentYear} PrepAI Ecosystem. All rights reserved.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            <Link to="#" className="text-[10px] font-black text-gray-600 hover:text-emerald-400 uppercase tracking-widest transition-colors">Security Check</Link>
            <Link to="#" className="text-[10px] font-black text-gray-600 hover:text-emerald-400 uppercase tracking-widest transition-colors">Private Policy</Link>
            <Link to="#" className="text-[10px] font-black text-gray-600 hover:text-emerald-400 uppercase tracking-widest transition-colors">Terms of Use</Link>
          </div>

          <div className="flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-2xl">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">v2.4.0 • Secured by SVSU Net</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
