import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { 
  User, Mail, Phone, Calendar, 
  MapPin, Notebook, Github, Linkedin, 
  Globe, Camera, Save, AlertTriangle,
  Clock, CheckCircle2, X, Target, GraduationCap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProfileSettings({ userProfile, onUpdate }) {
    const [formData, setFormData] = useState({
        name: userProfile?.name || '',
        email: userProfile?.email || '',
        phone: userProfile?.phone || '',
        dob: userProfile?.dob || '',
        sem: userProfile?.sem || '',
        interest: userProfile?.interest || '',
        bio: userProfile?.bio || '',
        github: userProfile?.github || '',
        linkedin: userProfile?.linkedin || '',
        website: userProfile?.website || '',
        profilePic: userProfile?.profilePic || ''
    });

    // Populate data when userProfile arrives or changes
    useEffect(() => {
        if (userProfile) {
            setFormData({
                name: userProfile.name || '',
                email: userProfile.email || '',
                phone: userProfile.phone || '',
                dob: userProfile.dob || '',
                sem: userProfile.sem || '',
                interest: userProfile.interest || '',
                bio: userProfile.bio || '',
                github: userProfile.github || '',
                linkedin: userProfile.linkedin || '',
                website: userProfile.website || '',
                profilePic: userProfile.profilePic || ''
            });
        }
    }, [userProfile]);

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', msg: '' });

    // Calculate days since last update (Mockup logic for 15-day warning)
    const lastUpdate = userProfile?.updatedAt?.toDate ? userProfile.updatedAt.toDate() : new Date();
    const daysSinceUpdate = Math.floor((new Date().getTime() - lastUpdate.getTime()) / (1000 * 60 * 60 * 24));
    const showWarning = daysSinceUpdate >= 10; // Warn after 10 days

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', msg: '' });

        try {
            const userRef = doc(db, "users", userProfile.uid);
            await updateDoc(userRef, {
                ...formData,
                updatedAt: new Date()
            });
            setStatus({ type: 'success', msg: 'Profile updated successfully!' });
            if (onUpdate) onUpdate();
        } catch (error) {
            console.error(error);
            setStatus({ type: 'error', msg: 'Failed to update profile. Please try again.' });
        } finally {
            setLoading(false);
            setTimeout(() => setStatus({ type: '', msg: '' }), 5000);
        }
    };

    return (
        <div className="animate-in slide-in-from-bottom-10 duration-700 text-left max-w-5xl mx-auto pb-20">
            
            {/* ALERT BOX: 15-Day Suspension Warning */}
            <AnimatePresence>
                {showWarning && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="mb-10 p-8 bg-rose-500/10 border border-rose-500/20 rounded-[2.5rem] flex items-center gap-6 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12"><AlertTriangle className="w-24 h-24" /></div>
                        <div className="w-14 h-14 rounded-2xl bg-rose-500 flex items-center justify-center text-white shadow-lg shadow-rose-500/40 shrink-0">
                            <Clock className="w-8 h-8 animate-pulse" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-white uppercase tracking-tight">Profile Integrity Warning!</h3>
                            <p className="text-gray-400 font-bold text-sm mt-1 uppercase tracking-widest leading-relaxed">
                                It has been <span className="text-rose-500 font-black">{daysSinceUpdate} days</span> since your last profile audit. 
                                SVSU Policy requires an update every 15 days to remain active. <span className="text-white underline underline-offset-4 decoration-rose-500">Failure to update may result in console suspension.</span>
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                
                {/* Left Column: Picture & Bio */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="p-10 bg-gray-950 border border-white/5 rounded-[3.5rem] flex flex-col items-center text-center group">
                        <div className="relative mb-8">
                            <div className="w-40 h-40 rounded-[3rem] bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 flex items-center justify-center text-gray-500 overflow-hidden relative shadow-2xl group-hover:scale-105 transition-transform duration-500">
                                {formData.profilePic ? (
                                    <img src={formData.profilePic} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    <User className="w-16 h-16 opacity-20" />
                                )}
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                                    <Camera className="text-white w-8 h-8" />
                                </div>
                            </div>
                            <span className="absolute -bottom-2 -right-2 px-4 py-1.5 bg-emerald-500 text-white text-[10px] font-black rounded-full border-4 border-gray-950 uppercase tracking-widest">Verified</span>
                        </div>
                        <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter italic leading-none">{formData.name || 'Your Name'}</h3>
                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{userProfile?.role || 'Student'} • SVSU ID: {userProfile?.uid?.slice(-6).toUpperCase()}</p>
                    </div>

                    <div className="p-8 bg-gray-950 border border-white/5 rounded-[3rem]">
                        <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-3">
                           <Notebook className="w-4 h-4" /> Personal Bio
                        </h4>
                        <textarea 
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            rows={5}
                            placeholder="Tell SVSU about your journey..."
                            className="w-full bg-white/[0.02] border border-white/5 rounded-2xl p-6 text-sm text-gray-400 font-bold focus:border-emerald-500 focus:outline-none transition-all placeholder:text-gray-800"
                        ></textarea>
                    </div>
                </div>

                {/* Right Column: Fields */}
                <div className="lg:col-span-8 space-y-10">
                    <div className="p-10 bg-gray-950 border border-white/5 rounded-[4rem] space-y-12">
                        
                        {/* Status Message */}
                        {status.msg && (
                            <motion.div 
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={`p-5 rounded-2xl flex items-center gap-4 ${status.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}
                            >
                                {status.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                                <span className="text-sm font-black uppercase tracking-tight">{status.msg}</span>
                            </motion.div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {[
                                { label: 'Full Display Name', icon: <User />, name: 'name', type: 'text' },
                                { label: 'Institutional Email', icon: <Mail />, name: 'email', type: 'email', disabled: true },
                                { label: 'Mobile Number', icon: <Phone />, name: 'phone', type: 'tel' },
                                { label: 'Date of Birth', icon: <Calendar />, name: 'dob', type: 'date' },
                                { label: 'Current Semester', icon: <GraduationCap />, name: 'sem', type: 'text', placeholder: 'e.g. 6th Sem' },
                                { label: 'Core Interest Field', icon: <Target />, name: 'interest', type: 'text', placeholder: 'e.g. Full Stack Dev' },
                            ].map((field) => (
                                <div key={field.name} className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">{field.label}</label>
                                    <div className="flex items-center gap-4 px-6 py-4 bg-white/[0.02] border border-white/5 rounded-2xl focus-within:border-emerald-500/50 transition-all group">
                                        <div className="text-gray-600 group-focus-within:text-emerald-500 transition-colors">{field.icon}</div>
                                        <input 
                                            name={field.name}
                                            type={field.type}
                                            value={formData[field.name]}
                                            onChange={handleChange}
                                            disabled={field.disabled}
                                            placeholder={field.placeholder}
                                            className="bg-transparent border-none outline-none text-white font-bold w-full text-sm placeholder:text-gray-800 disabled:opacity-30"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Social Links */}
                        <div className="space-y-8 pt-8 border-t border-white/5">
                            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest italic ml-2">Digital Identities</h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {[
                                    { icon: <Linkedin />, name: 'linkedin', placeholder: 'LinkedIn Link', color: 'hover:border-blue-500' },
                                    { icon: <Github />, name: 'github', placeholder: 'Github Link', color: 'hover:border-white' },
                                    { icon: <Globe />, name: 'website', placeholder: 'Portfolio Link', color: 'hover:border-emerald-500' },
                                ].map((social) => (
                                    <div key={social.name} className={`flex items-center gap-4 px-6 py-4 bg-white/[0.03] border border-white/5 rounded-2xl transition-all ${social.color} group`}>
                                        <div className="text-gray-500 group-hover:scale-110 transition-transform">{social.icon}</div>
                                        <input 
                                            name={social.name}
                                            value={formData[social.name]}
                                            onChange={handleChange}
                                            placeholder={social.placeholder}
                                            className="bg-transparent border-none outline-none text-white font-bold w-full text-[10px] placeholder:text-gray-800"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 pt-12">
                            <button 
                                type="submit"
                                disabled={loading}
                                className="flex-1 flex items-center justify-center gap-3 py-6 bg-emerald-600 hover:bg-emerald-500 text-white rounded-3xl font-black text-lg transition-all shadow-xl shadow-emerald-600/20 active:scale-95 disabled:opacity-50"
                            >
                                {loading ? 'Auditing Changes...' : <><Save className="w-6 h-6" /> Commit & Save Changes</>}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
