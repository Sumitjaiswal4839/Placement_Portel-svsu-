import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFormValidation } from '../hooks/useFormValidation';
import { Mail, Lock, GraduationCap, ChevronLeft, AlertCircle, CheckCircle } from 'lucide-react';

export default function FacultyLoginPage() {
  const [showRegister, setShowRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const { validate } = useFormValidation();

  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    firstName: '',
    lastName: '',
    facultyId: '',
    department: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const { isValid, errs } = validate({ email: loginData.email, password: loginData.password }, true, false);
    if (!isValid) {
      setError(Object.values(errs)[0]);
      return;
    }

    setLoading(true);
    try {
      await login(loginData.email, loginData.password);
      navigate('/faculty-panel');
    } catch (err) {
      setError('Invalid identity or account pending approval.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    const { isValid, errs } = validate(registerData, false, false);
    if (!isValid) {
      setError(Object.values(errs)[0]);
      return;
    }

    setLoading(true);
    try {
      // Signup with 'pending_faculty' role
      await signup(registerData.email, registerData.password, 'pending_faculty', {
        name: `${registerData.firstName} ${registerData.lastName}`,
        facultyId: registerData.facultyId,
        department: registerData.department,
        approved: false
      });
      setSuccess('Request submitted! Please wait for Admin approval.');
      setRegisterData({ firstName: '', lastName: '', facultyId: '', department: '', email: '', password: '', confirmPassword: '' });
      setTimeout(() => setShowRegister(false), 3000);
    } catch (err) {
      setError('Failed to submit request. Account may already exist.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#05080a] font-['Outfit'] flex items-center justify-center p-4 overflow-hidden relative transition-colors duration-500">
      
      {/* Decorative bg */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/20 dark:bg-blue-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-400/20 dark:bg-purple-500/10 blur-[120px] rounded-full"></div>

      <div className="z-10 w-full max-w-[1000px] grid lg:grid-cols-2 bg-white dark:bg-gray-900 border border-slate-200 dark:border-white/5 rounded-[3rem] overflow-hidden shadow-2xl transition-colors duration-500">
        
        {/* Left Side: Branding */}
        <div className="relative p-12 bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-blue-700 dark:to-indigo-900 flex flex-col justify-between hidden lg:flex shadow-inner">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-sm border border-white/10">
                 <GraduationCap />
              </div>
              <span className="text-xl font-black text-white uppercase tracking-widest">PrepAI Faculty</span>
           </div>

           <div>
              <h1 className="text-4xl font-black text-white leading-tight mb-4 italic">योगः कर्मसु कौशलम्</h1>
              <p className="text-blue-50 dark:text-blue-100/70 text-lg font-medium opacity-90">Empower the next generation of engineers with industry-aligned mentorship.</p>
           </div>

           <div className="p-6 bg-white/10 dark:bg-white/5 rounded-2xl border border-white/20 dark:border-white/10 backdrop-blur-md shadow-sm">
              <div className="flex gap-4 items-center">
                 <div className="w-10 h-10 rounded-full bg-white dark:bg-emerald-500 flex items-center justify-center text-emerald-600 dark:text-white shadow-md dark:shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                    <CheckCircle />
                 </div>
                 <p className="text-xs font-bold text-white uppercase tracking-widest leading-relaxed">Admin Verified Workflow Enabled</p>
              </div>
           </div>
        </div>

        {/* Right Side: Forms */}
        <div className="p-8 lg:p-16 flex flex-col justify-center bg-slate-50 dark:bg-gray-950/50 relative z-10 transition-colors duration-500">
          
          <button onClick={() => navigate('/')} className="absolute top-8 right-8 p-2 rounded-xl bg-white dark:bg-white/5 text-slate-400 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white shadow-sm dark:shadow-none border border-slate-200 dark:border-transparent transition-all">
             <ChevronLeft />
          </button>

          {/* Error/Success Messages */}
          {error && <div className="mb-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-bold flex items-center gap-3 shadow-sm dark:shadow-none">
             <AlertCircle className="w-4 h-4" /> {error}
          </div>}
          {success && <div className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-3 shadow-sm dark:shadow-none">
             <CheckCircle className="w-4 h-4" /> {success}
          </div>}

          {!showRegister ? (
            <div className="animate-in fade-in slide-in-from-right-10 duration-500">
               <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Faculty Login</h2>
               <p className="text-slate-500 dark:text-gray-500 text-sm mb-10 font-medium">Access your classroom and mentorship dashboard.</p>

               <form onSubmit={handleLoginSubmit} className="space-y-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-500 dark:text-gray-600 uppercase tracking-widest ml-1">Official Email</label>
                     <div className="relative group">
                        <Mail className="absolute left-4 top-4 w-5 h-5 text-slate-400 dark:text-gray-700 group-focus-within:text-blue-500 transition-colors" />
                        <input type="email" required placeholder="faculty@svsu.ac.in" className="w-full p-4 pl-12 bg-white dark:bg-gray-950 border border-slate-200 dark:border-white/5 rounded-2xl text-slate-900 dark:text-white outline-none focus:border-blue-400 dark:focus:border-blue-500/50 focus:shadow-sm dark:focus:shadow-none transition-all shadow-inner dark:shadow-none placeholder-slate-300 dark:placeholder-gray-700 font-bold"
                        value={loginData.email} onChange={e => setLoginData({...loginData, email: e.target.value})} />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-500 dark:text-gray-600 uppercase tracking-widest ml-1">Security Key</label>
                     <div className="relative group">
                        <Lock className="absolute left-4 top-4 w-5 h-5 text-slate-400 dark:text-gray-700 group-focus-within:text-blue-500 transition-colors" />
                        <input type="password" required placeholder="••••••••" className="w-full p-4 pl-12 bg-white dark:bg-gray-950 border border-slate-200 dark:border-white/5 rounded-2xl text-slate-900 dark:text-white outline-none focus:border-blue-400 dark:focus:border-blue-500/50 focus:shadow-sm dark:focus:shadow-none transition-all shadow-inner dark:shadow-none placeholder-slate-300 dark:placeholder-gray-700 font-bold"
                        value={loginData.password} onChange={e => setLoginData({...loginData, password: e.target.value})} />
                     </div>
                  </div>
                  <button disabled={loading} className="w-full py-5 bg-blue-600 text-white font-black rounded-2xl shadow-md dark:shadow-[0_0_30px_rgba(37,99,235,0.2)] hover:shadow-lg dark:hover:shadow-[0_0_40px_rgba(37,99,235,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all text-lg uppercase tracking-widest mt-2">
                     {loading ? 'Authenticating...' : 'Sign In'}
                  </button>
               </form>

               <p className="mt-10 text-center text-sm font-bold text-slate-500 dark:text-gray-600">
                  New faculty member? <br />
                  <button onClick={() => setShowRegister(true)} className="text-blue-600 dark:text-blue-500 hover:text-blue-700 dark:hover:text-blue-400 mt-2 hover:underline">Request Institution Access</button>
               </p>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-left-10 duration-500 max-h-[70vh] overflow-y-auto custom-scrollbar pr-2">
               <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Request Access</h2>
               <p className="text-slate-500 dark:text-gray-500 text-sm mb-10 font-medium">Your account will be live after Admin verification.</p>

               <form onSubmit={handleRegisterSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-500 dark:text-gray-600 uppercase tracking-widest ml-1">First Name</label>
                        <input type="text" required className="w-full p-4 bg-white dark:bg-gray-950 border border-slate-200 dark:border-white/5 rounded-2xl text-slate-900 dark:text-white outline-none focus:border-indigo-400 dark:focus:border-indigo-500/50 focus:shadow-sm dark:focus:shadow-none shadow-inner dark:shadow-none font-bold"
                        value={registerData.firstName} onChange={e => setRegisterData({...registerData, firstName: e.target.value})} />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-500 dark:text-gray-600 uppercase tracking-widest ml-1">Last Name</label>
                        <input type="text" required className="w-full p-4 bg-white dark:bg-gray-950 border border-slate-200 dark:border-white/5 rounded-2xl text-slate-900 dark:text-white outline-none focus:border-indigo-400 dark:focus:border-indigo-500/50 focus:shadow-sm dark:focus:shadow-none shadow-inner dark:shadow-none font-bold"
                        value={registerData.lastName} onChange={e => setRegisterData({...registerData, lastName: e.target.value})} />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-500 dark:text-gray-600 uppercase tracking-widest ml-1">Faculty ID</label>
                     <input type="text" required placeholder="Ex: SVSU-ENG-102" className="w-full p-4 bg-white dark:bg-gray-950 border border-slate-200 dark:border-white/5 rounded-2xl text-slate-900 dark:text-white outline-none focus:border-indigo-400 dark:focus:border-indigo-500/50 focus:shadow-sm dark:focus:shadow-none shadow-inner dark:shadow-none font-bold placeholder-slate-300 dark:placeholder-gray-700"
                     value={registerData.facultyId} onChange={e => setRegisterData({...registerData, facultyId: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-500 dark:text-gray-600 uppercase tracking-widest ml-1">Official Email</label>
                     <input type="email" required placeholder="name@svsu.ac.in" className="w-full p-4 bg-white dark:bg-gray-950 border border-slate-200 dark:border-white/5 rounded-2xl text-slate-900 dark:text-white outline-none focus:border-indigo-400 dark:focus:border-indigo-500/50 focus:shadow-sm dark:focus:shadow-none shadow-inner dark:shadow-none font-bold placeholder-slate-300 dark:placeholder-gray-700"
                     value={registerData.email} onChange={e => setRegisterData({...registerData, email: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-500 dark:text-gray-600 uppercase tracking-widest ml-1">Security Key</label>
                     <input type="password" required className="w-full p-4 bg-white dark:bg-gray-950 border border-slate-200 dark:border-white/5 rounded-2xl text-slate-900 dark:text-white outline-none focus:border-indigo-400 dark:focus:border-indigo-500/50 focus:shadow-sm dark:focus:shadow-none shadow-inner dark:shadow-none font-bold"
                     value={registerData.password} onChange={e => setRegisterData({...registerData, password: e.target.value})} />
                  </div>
                   <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-500 dark:text-gray-600 uppercase tracking-widest ml-1">Confirm Key</label>
                     <input type="password" required className="w-full p-4 bg-white dark:bg-gray-950 border border-slate-200 dark:border-white/5 rounded-2xl text-slate-900 dark:text-white outline-none focus:border-indigo-400 dark:focus:border-indigo-500/50 focus:shadow-sm dark:focus:shadow-none shadow-inner dark:shadow-none font-bold"
                     value={registerData.confirmPassword} onChange={e => setRegisterData({...registerData, confirmPassword: e.target.value})} />
                  </div>
                  
                  <button disabled={loading} className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-md dark:shadow-[0_0_30px_rgba(79,70,229,0.2)] hover:shadow-lg dark:hover:shadow-[0_0_40px_rgba(79,70,229,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all text-lg uppercase tracking-widest mt-2">
                     {loading ? 'Submitting...' : 'Register For Approval'}
                  </button>
               </form>

               <button onClick={() => setShowRegister(false)} className="w-full mt-6 text-center text-sm font-bold text-slate-500 dark:text-gray-600 hover:text-slate-800 dark:hover:text-white transition-colors">Already registered? Back to Login</button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
