import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Lock, Fingerprint, ChevronLeft, SatelliteDish } from 'lucide-react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await login(email, password);
      // AuthContext handles role checking, App.tsx redirects if not admin
      navigate('/admin-panel');
    } catch (err) {
      setError('Invalid credentials or unauthorized access. Check Firebase console for roles.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#05080a] font-['Outfit'] flex items-center justify-center p-4 relative overflow-hidden text-slate-900 dark:text-white transition-colors duration-500">
      {/* Secure background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 hidden md:block z-0 pointer-events-none transition-colors duration-500"></div>

      {/* Decorative pulse rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-red-500/5 rounded-full z-0 pointer-events-none scale-150 md:scale-100"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-red-500/10 rounded-full z-0 pointer-events-none scale-150 md:scale-100"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-red-500/20 rounded-full z-0 pointer-events-none scale-150 md:scale-100 bg-red-50/50 dark:bg-red-500/5"></div>

      <div className="z-10 w-full max-w-md perspective-1000">
        <div className="bg-white dark:bg-[#0a0f18] border border-slate-200 dark:border-white/10 rounded-3xl p-8 shadow-xl relative backdrop-blur-xl transition-all hover:-translate-y-1 hover:shadow-2xl duration-500">
          
          {/* Top accent line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
          
          <div className="text-center mb-10 relative">
            <div className="w-20 h-20 bg-slate-50 dark:bg-black/50 border border-slate-200 dark:border-white/10 rounded-2xl flex items-center justify-center text-red-600 text-3xl mx-auto mb-6 shadow-sm overflow-hidden relative group transition-colors duration-500">
               <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-red-500/10 to-transparent"></div>
               <Shield className="w-8 h-8 group-hover:scale-110 transition-transform drop-shadow-sm" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-widest uppercase mb-1">System Admin</h2>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 rounded-full text-xs font-mono text-red-600 dark:text-red-400 tracking-widest">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              AUTHORIZED PERSONNEL ONLY
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && <div className="p-3 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl text-xs text-red-600 dark:text-red-400 font-bold text-center mb-4 uppercase tracking-widest">{error}</div>}
            
            <div>
              <label className="block text-slate-500 dark:text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-3 ml-1">Admin ID / Email</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10 transition-colors group-focus-within:text-red-500 text-slate-400 dark:text-gray-600">
                  <Fingerprint className="w-5 h-5" />
                </div>
                <input 
                  type="email" 
                  className="w-full bg-slate-50 dark:bg-black/50 border border-slate-200 dark:border-white/5 text-slate-900 dark:text-white rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-red-400 dark:focus:border-red-500/50 focus:bg-white dark:focus:bg-[#0a0f18] focus:shadow-sm dark:focus:shadow-none transition-all font-mono text-sm placeholder-slate-400 dark:placeholder-gray-700 relative z-0 shadow-inner dark:shadow-none"
                  placeholder="admin@system.local"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
               <div className="flex items-center justify-between mb-3 ml-1">
                 <label className="block text-slate-500 dark:text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">Security Key</label>
                 <a href="#" className="text-[10px] text-slate-400 dark:text-gray-600 hover:text-red-500 transition-colors tracking-wider font-mono uppercase">Recover Key</a>
               </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10 transition-colors group-focus-within:text-red-500 text-slate-400 dark:text-gray-600">
                  <Lock className="w-5 h-5" />
                </div>
                <input 
                  type="password" 
                  className="w-full bg-slate-50 dark:bg-black/50 border border-slate-200 dark:border-white/5 text-slate-900 dark:text-white rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-red-400 dark:focus:border-red-500/50 focus:bg-white dark:focus:bg-[#0a0f18] focus:shadow-sm dark:focus:shadow-none transition-all font-mono text-lg tracking-[0.2em] placeholder-slate-400 dark:placeholder-gray-700 relative z-0 shadow-inner dark:shadow-none"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button disabled={loading} type="submit" className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 dark:from-red-700 dark:to-red-900 dark:hover:from-red-600 dark:hover:to-red-800 border border-red-500 dark:border-red-700 text-white font-bold py-4 rounded-xl transition-all uppercase tracking-[0.2em] shadow-md dark:shadow-[0_0_30px_rgba(220,38,38,0.2)] hover:shadow-lg dark:hover:shadow-[0_0_40px_rgba(220,38,38,0.4)] flex items-center justify-center gap-3 mt-8 relative overflow-hidden group hover:-translate-y-0.5 disabled:opacity-50">
               <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_50%,transparent_75%)] bg-[length:250%_250%,100%_100%] transition-[background-position_0s_ease] hover:bg-[length:250%_250%,100%_100%] group-hover:-translate-x-full duration-1000"></div>
              <SatelliteDish className={`w-5 h-5 relative z-10 ${loading ? 'animate-pulse' : ''}`} /> 
              <span className="relative z-10 text-sm">{loading ? 'Verifying...' : 'Authenticate'}</span>
            </button>

            {/* Temporary Bypass for Development/Testing */}
            <div className="mt-4 flex flex-col gap-2">
              <button 
                type="button" 
                onClick={() => navigate('/admin-panel')} 
                className="w-full py-2 rounded-lg bg-white dark:bg-transparent border border-slate-200 dark:border-white/10 text-[10px] font-bold text-slate-500 dark:text-gray-500 hover:text-slate-800 dark:hover:text-white transition-all uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-white/5 shadow-sm dark:shadow-none"
              >
                Skip Auth for Testing (UI Preview Only)
              </button>
              <p className="text-[8px] text-slate-400 dark:text-gray-600 text-center uppercase tracking-tighter italic">Warning: Real database features won't work without a valid admin role.</p>
            </div>
          </form>
          
          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/5 text-center">
            <Link to="/" className="text-slate-500 dark:text-gray-600 hover:text-slate-800 dark:hover:text-white transition-colors text-xs font-mono uppercase tracking-widest flex items-center justify-center gap-2">
              <ChevronLeft className="w-3 h-3" /> Terminate Session
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
