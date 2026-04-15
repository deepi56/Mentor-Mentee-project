import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { UserPlus, Mail, Lock, User, Briefcase, Star, Sparkles, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'mentee', tags: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      };
      const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(t => t);
      if (formData.role === 'mentor') payload.skills = tagsArray;
      else payload.interests = tagsArray;

      const res = await axios.post('http://localhost:5000/api/auth/register', payload);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 overflow-hidden relative font-sans">
      {/* Background Decor */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-[600px] h-[600px] bg-primary-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
        <div className="absolute top-40 -right-20 w-[600px] h-[600px] bg-teal-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" style={{animationDelay: "2s"}} />
        <div className="absolute -bottom-40 left-60 w-[600px] h-[600px] bg-blue-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" style={{animationDelay: "4s"}} />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-xl z-10"
      >
        <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 lg:p-12 shadow-2xl shadow-primary-900/10 border border-white/50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 via-primary-500 to-teal-400"></div>
          
          <div className="text-center mb-10 mt-2">
            <motion.div 
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-primary-50 text-primary-500 mb-6 shadow-inner border border-primary-100/50"
            >
              <Sparkles size={36} strokeWidth={1.5} />
            </motion.div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Join MentorMatch</h1>
            <p className="text-slate-500 mt-3 text-lg font-medium">Connect, grow, and empower each other.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            <div className="grid grid-cols-2 gap-4 mb-8">
              {['mentee', 'mentor'].map(role => (
                <label key={role} className={`relative flex flex-col items-center justify-center p-5 rounded-2xl cursor-pointer border-2 transition-all duration-300 ${
                  formData.role === role 
                    ? 'border-primary-500 bg-primary-50 shadow-md shadow-primary-500/10 text-primary-700' 
                    : 'border-slate-100 bg-white text-slate-400 hover:border-primary-200 hover:bg-slate-50 hover:text-slate-600'
                }`}>
                  <input type="radio" name="role" value={role} checked={formData.role === role} onChange={handleChange} className="sr-only" />
                  <motion.div animate={{ scale: formData.role === role ? 1.1 : 1 }}>
                    {role === 'mentor' ? <Briefcase className="mb-3" size={28} /> : <Star className="mb-3" size={28} />}
                  </motion.div>
                  <span className="font-bold tracking-wide capitalize">{role}</span>
                  <AnimatePresence>
                    {formData.role === role && (
                        <motion.div 
                          initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                          className="absolute top-3 right-3 w-3 h-3 rounded-full bg-primary-500 shadow-sm"
                        />
                    )}
                  </AnimatePresence>
                </label>
              ))}
            </div>

            <div className="space-y-5">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                  <User size={22} strokeWidth={1.5} />
                </div>
                <input required type="text" name="name" placeholder="Full Name" onChange={handleChange} className="w-full pl-14 pr-5 py-4 rounded-2xl bg-slate-50/50 border border-slate-200 focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all placeholder:text-slate-400 font-medium text-slate-700 text-lg" />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                  <Mail size={22} strokeWidth={1.5} />
                </div>
                <input required type="email" name="email" placeholder="Email Address" onChange={handleChange} className="w-full pl-14 pr-5 py-4 rounded-2xl bg-slate-50/50 border border-slate-200 focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all placeholder:text-slate-400 font-medium text-slate-700 text-lg" />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                  <Lock size={22} strokeWidth={1.5} />
                </div>
                <input required type="password" name="password" placeholder="Password" onChange={handleChange} className="w-full pl-14 pr-5 py-4 rounded-2xl bg-slate-50/50 border border-slate-200 focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all placeholder:text-slate-400 font-medium text-slate-700 text-lg" />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                  <UserPlus size={22} strokeWidth={1.5} />
                </div>
                <input required type="text" name="tags" placeholder={formData.role === 'mentor' ? "Skills (comma separated)" : "Interests (comma separated)"} onChange={handleChange} className="w-full pl-14 pr-5 py-4 rounded-2xl bg-slate-50/50 border border-slate-200 focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all placeholder:text-slate-400 font-medium text-slate-700 text-lg" />
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              type="submit" 
              className="w-full mt-8 py-4 px-6 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white rounded-2xl font-bold shadow-xl shadow-primary-500/30 transition-all flex justify-center items-center gap-2 group text-lg disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Account...' : 'Finish Registration'}
              {!loading && <ChevronRight size={22} className="group-hover:translate-x-1 transition-transform" />}
            </motion.button>
          </form>
          
          <p className="text-center mt-10 text-slate-500 font-medium text-lg">
            Already have an account? <Link to="/login" className="text-primary-600 hover:text-primary-500 font-bold px-1 transition-colors">Sign in here</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
