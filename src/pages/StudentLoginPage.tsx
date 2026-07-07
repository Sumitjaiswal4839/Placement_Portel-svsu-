import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFormValidation } from '../hooks/useFormValidation';
import { 
  Rocket, Brain, ArrowRight, ArrowLeft, 
  Mail, Lock, User, ShieldCheck, 
  Github, Globe, Sparkles 
} from 'lucide-react';

export default function StudentLoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const { validate } = useFormValidation();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    inviteCode: ''
  });

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');

    const { isValid, errs } = validate(formData, isLogin, true);
    if (!isValid) {
      setError(Object.values(errs)[0]);
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        await signup(formData.email, formData.password, 'student', {
          name: `${formData.firstName} ${formData.lastName}`,
          inviteCode: formData.inviteCode
        });
      }
      navigate('/student-dashboard');
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#07090d] text-slate-900 dark:text-white flex overflow-hidden font-['Outfit'] transition-colors duration-500">
      
      {/* Left split - Aesthetics */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-center p-12 overflow-hidden bg-white dark:bg-transparent border-r border-slate-200 dark:border-white/5 transition-colors duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 dark:from-blue-900/40 via-indigo-50 dark:via-purple-900/40 to-fuchsia-50 dark:to-[#07090d] z-0 transition-colors duration-500"></div>
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-300/30 dark:bg-blue-500/30 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-fuchsia-300/20 dark:bg-fuchsia-500/20 rounded-full blur-[150px]"></div>
        
        <div className="relative z-10 max-w-lg mx-auto text-left">
          <Link to="/" className="inline-block mb-12 text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 dark:from-blue-400 to-fuchsia-600 dark:to-fuchsia-400 tracking-widest hover:scale-105 transition-transform cursor-pointer drop-shadow-sm dark:drop-shadow-none">
            PrepAI <span className="text-sm font-bold tracking-normal text-slate-700 dark:text-white bg-white/50 dark:bg-white/10 px-3 py-1 rounded-full border border-slate-200 dark:border-white/10 ml-2 align-middle shadow-sm dark:shadow-none">STUDENT</span>
          </Link>
          
          <h1 className="text-5xl font-black leading-tight mb-6 text-slate-900 dark:text-white">
            Accelerate your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 dark:from-blue-400 to-fuchsia-600 dark:to-fuchsia-400 drop-shadow-sm dark:drop-shadow-[0_0_15px_rgba(168,85,247,0.5)] italic">career journey.</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-gray-400 mb-10 leading-relaxed font-medium">
            Join thousands of students mastering their interview skills and securing top-tier placements.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/60 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 p-6 rounded-3xl flex items-center gap-4 hover:bg-white dark:hover:bg-white/10 transition-colors group shadow-sm dark:shadow-none">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center text-xl shadow-sm dark:shadow-inner group-hover:scale-110 transition-transform">
                <Rocket />
              </div>
              <div>
                <div className="font-black text-sm uppercase tracking-tighter text-slate-800 dark:text-white">Fast Track</div>
                <div className="text-[10px] text-slate-500 dark:text-gray-500 font-bold uppercase tracking-widest">To top MNCs</div>
              </div>
            </div>
            <div className="bg-white/60 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 p-6 rounded-3xl flex items-center gap-4 hover:bg-white dark:hover:bg-white/10 transition-colors group shadow-sm dark:shadow-none">
              <div className="w-12 h-12 bg-fuchsia-100 dark:bg-fuchsia-500/20 text-fuchsia-600 dark:text-fuchsia-400 rounded-2xl flex items-center justify-center text-xl shadow-sm dark:shadow-inner group-hover:scale-110 transition-transform">
                <Brain />
              </div>
              <div>
                <div className="font-black text-sm uppercase tracking-tighter text-slate-800 dark:text-white">AI Mock</div>
                <div className="text-[10px] text-slate-500 dark:text-gray-500 font-bold uppercase tracking-widest">Real feedback</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right split - Forms */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative z-10 bg-slate-50 dark:bg-[#0b0e14] dark:shadow-[-20px_0_50px_rgba(0,0,0,0.5)] transition-colors duration-500">
        <div className="w-full max-w-md text-left">
          {/* Mobile brand (hidden on lg) */}
          <div className="lg:hidden text-center mb-10">
            <Link to="/" className="inline-block text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 dark:from-blue-400 to-fuchsia-600 dark:to-fuchsia-400 tracking-widest">
              PrepAI
            </Link>
            <div className="text-[10px] font-black text-slate-500 dark:text-gray-400 mt-2 tracking-[0.3em] uppercase">STUDENT PORTAL</div>
          </div>

          <div className="bg-white dark:bg-[#12161f] p-10 rounded-[2.5rem] border border-slate-200 dark:border-white/5 shadow-xl dark:shadow-2xl relative overflow-hidden transition-colors duration-500">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-fuchsia-500"></div>
            
            <div className="flex bg-slate-100 dark:bg-black/40 p-1 mb-10 rounded-2xl border border-slate-200 dark:border-white/5 shadow-inner dark:shadow-none">
              <button 
                type="button"
                className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all duration-300 ${isLogin ? 'bg-white dark:bg-gradient-to-r dark:from-blue-600 dark:to-fuchsia-600 text-blue-600 dark:text-white shadow-sm dark:shadow-lg border border-slate-200 dark:border-none' : 'text-slate-500 dark:text-gray-500 hover:text-slate-800 dark:hover:text-white'}`}
                onClick={() => setIsLogin(true)}
              >
                Sign In
              </button>
              <button 
                type="button"
                className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all duration-300 ${!isLogin ? 'bg-white dark:bg-gradient-to-r dark:from-blue-600 dark:to-fuchsia-600 text-fuchsia-600 dark:text-white shadow-sm dark:shadow-lg border border-slate-200 dark:border-none' : 'text-slate-500 dark:text-gray-500 hover:text-slate-800 dark:hover:text-white'}`}
                onClick={() => setIsLogin(false)}
              >
                Join Clan
              </button>
            </div>

            {error && (
              <div className="mb-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-600 dark:text-rose-400 text-[10px] font-black uppercase tracking-widest text-center animate-pulse shadow-sm dark:shadow-none">
                {error}
              </div>
            )}

            <form onSubmit={handleAuth} className="space-y-6">
              {!isLogin && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-500 dark:text-gray-500 text-[10px] font-black uppercase mb-2 tracking-[0.2em] ml-1">First Name</label>
                    <input type="text" required className="w-full bg-slate-50 dark:bg-[#0b0e14] border border-slate-200 dark:border-white/5 text-slate-900 dark:text-white rounded-xl py-4 px-5 focus:outline-none focus:border-blue-400 dark:focus:border-blue-500/50 focus:bg-white dark:focus:bg-[#0b0e14] focus:shadow-sm dark:focus:shadow-none transition-all placeholder-slate-400 dark:placeholder-gray-800 text-sm font-bold shadow-inner dark:shadow-none" placeholder="ELON" 
                    value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-slate-500 dark:text-gray-500 text-[10px] font-black uppercase mb-2 tracking-[0.2em] ml-1">Last Name</label>
                    <input type="text" required className="w-full bg-slate-50 dark:bg-[#0b0e14] border border-slate-200 dark:border-white/5 text-slate-900 dark:text-white rounded-xl py-4 px-5 focus:outline-none focus:border-blue-400 dark:focus:border-blue-500/50 focus:bg-white dark:focus:bg-[#0b0e14] focus:shadow-sm dark:focus:shadow-none transition-all placeholder-slate-400 dark:placeholder-gray-800 text-sm font-bold shadow-inner dark:shadow-none" placeholder="MUSK" 
                    value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
                  </div>
                </div>
              )}
              
              <div>
                <label className="block text-slate-500 dark:text-gray-500 text-[10px] font-black uppercase mb-2 tracking-[0.2em] ml-1">Neural ID / Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-4 w-4 h-4 text-slate-400 dark:text-gray-700" />
                  <input type="email" required className="w-full bg-slate-50 dark:bg-[#0b0e14] border border-slate-200 dark:border-white/5 text-slate-900 dark:text-white rounded-2xl py-4 pl-12 pr-5 focus:outline-none focus:border-blue-400 dark:focus:border-blue-500/50 focus:bg-white dark:focus:bg-[#0b0e14] focus:shadow-sm dark:focus:shadow-none transition-all placeholder-slate-400 dark:placeholder-gray-800 text-sm font-bold shadow-inner dark:shadow-none" placeholder="yourname@svsu.ac.in" 
                  value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
              </div>
              
              <div>
                <label className="block text-slate-500 dark:text-gray-500 text-[10px] font-black uppercase mb-2 tracking-[0.2em] ml-1">Access Key / Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-4 w-4 h-4 text-slate-400 dark:text-gray-700" />
                  <input type="password" required className="w-full bg-slate-50 dark:bg-[#0b0e14] border border-slate-200 dark:border-white/5 text-slate-900 dark:text-white rounded-2xl py-4 pl-12 pr-5 focus:outline-none focus:border-blue-400 dark:focus:border-blue-500/50 focus:bg-white dark:focus:bg-[#0b0e14] focus:shadow-sm dark:focus:shadow-none transition-all placeholder-slate-400 dark:placeholder-gray-800 text-sm font-bold tracking-widest shadow-inner dark:shadow-none" placeholder="••••••••" 
                  value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
                </div>
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-slate-500 dark:text-gray-500 text-[10px] font-black uppercase mb-2 tracking-[0.2em] ml-1">Confirm Access Key</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-4 w-4 h-4 text-slate-400 dark:text-gray-700" />
                    <input type="password" required className="w-full bg-slate-50 dark:bg-[#0b0e14] border border-slate-200 dark:border-white/5 text-slate-900 dark:text-white rounded-2xl py-4 pl-12 pr-5 focus:outline-none focus:border-fuchsia-400 dark:focus:border-fuchsia-500/50 focus:bg-white dark:focus:bg-[#0b0e14] focus:shadow-sm dark:focus:shadow-none transition-all placeholder-slate-400 dark:placeholder-gray-800 text-sm font-bold tracking-widest shadow-inner dark:shadow-none" placeholder="••••••••" 
                    value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} />
                  </div>
                </div>
              )}

              {!isLogin && (
                <div>
                  <label className="block text-slate-500 dark:text-gray-500 text-[10px] font-black uppercase mb-2 tracking-[0.2em] ml-1">Institution Code</label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-4 top-4 w-4 h-4 text-slate-400 dark:text-gray-700" />
                    <input type="text" required className="w-full bg-slate-50 dark:bg-[#0b0e14] border border-slate-200 dark:border-white/5 text-slate-900 dark:text-white rounded-2xl py-4 pl-12 pr-5 focus:outline-none focus:border-fuchsia-400 dark:focus:border-fuchsia-500/50 focus:bg-white dark:focus:bg-[#0b0e14] focus:shadow-sm dark:focus:shadow-none transition-all placeholder-slate-400 dark:placeholder-gray-800 text-sm font-bold uppercase shadow-inner dark:shadow-none" placeholder="e.g. SVSU-2026" 
                    value={formData.inviteCode} onChange={e => setFormData({...formData, inviteCode: e.target.value})} />
                  </div>
                </div>
              )}

              <button disabled={loading} type="submit" className="w-full bg-gradient-to-r from-blue-600 to-fuchsia-600 hover:from-blue-700 hover:to-fuchsia-700 dark:hover:from-blue-500 dark:hover:to-fuchsia-500 text-white font-black py-5 rounded-[1.5rem] transition-all duration-300 shadow-md dark:shadow-[0_0_30px_rgba(168,85,247,0.2)] hover:shadow-xl dark:hover:shadow-[0_0_40px_rgba(168,85,247,0.4)] hover:-translate-y-1 mt-8 text-sm uppercase tracking-[0.3em] flex items-center justify-center gap-3">
                {loading ? 'Transmitting...' : (isLogin ? <><Rocket className="w-4 h-4"/> Enter Portal</> : <><User className="w-4 h-4"/> Initialize Profile</>)} 
              </button>

              <div className="relative flex items-center py-6">
                <div className="flex-grow border-t border-slate-200 dark:border-white/5"></div>
                <span className="flex-shrink-0 mx-4 text-slate-400 dark:text-gray-700 text-[9px] uppercase tracking-[0.3em] font-black">Meta Verification</span>
                <div className="flex-grow border-t border-slate-200 dark:border-white/5"></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button type="button" className="w-full bg-white dark:bg-[#0b0e14] border border-slate-200 dark:border-white/5 text-xs font-black uppercase tracking-widest text-slate-600 dark:text-gray-400 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 hover:border-slate-300 dark:hover:border-white/10 shadow-sm dark:shadow-none transition-all flex items-center justify-center gap-2">
                  <Globe className="w-4 h-4 text-blue-500" /> Google
                </button>
                <button type="button" className="w-full bg-slate-900 dark:bg-[#0b0e14] border border-slate-800 dark:border-white/5 text-xs font-black uppercase tracking-widest text-white dark:text-gray-400 py-3 rounded-xl hover:bg-black dark:hover:bg-white/5 shadow-sm dark:shadow-none transition-all flex items-center justify-center gap-2">
                  <Github className="w-4 h-4 text-white" /> GitHub
                </button>
              </div>
            </form>
          </div>
          
          <div className="text-center mt-10">
             <Link to="/" className="text-slate-500 dark:text-gray-600 hover:text-slate-800 dark:hover:text-white transition-all text-[10px] font-black uppercase tracking-[0.2em] items-center inline-flex gap-2">
               <ArrowLeft className="w-3 h-3" /> Terminate Session
             </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
