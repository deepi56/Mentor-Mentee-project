import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';
import { UserPlus, Sparkles, Star, MapPin, Briefcase, X, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Matches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/match/mentors', {
          headers: { 'x-auth-token': token }
        });
        setMatches(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  const requestMatch = async (mentorId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/match/request', { mentorId }, {
        headers: { 'x-auth-token': token }
      });
      alert('Match requested successfully!');
      setSelectedUser(null);
    } catch (err) {
      alert('Failed to request match');
    }
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemAnim = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <Layout>
      <div className="mb-12 flex items-center justify-between bg-gradient-to-r from-slate-900 via-primary-900 to-teal-900 rounded-[2rem] p-10 shadow-2xl shadow-primary-900/20 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-3xl mix-blend-overlay"></div>
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl"></div>
        <div className="z-10 w-full max-w-3xl">
          <span className="inline-block px-3 py-1 mb-4 rounded-full bg-white/10 border border-white/20 text-xs font-bold tracking-widest uppercase text-teal-300 backdrop-blur-md">Powered by AI</span>
          <h1 className="text-4xl md:text-5xl font-black mb-4 flex items-center gap-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-teal-100">
            <Sparkles className="text-teal-400 w-10 h-10" />
            AI Matched Mentors
          </h1>
          <p className="text-slate-300 font-medium text-lg md:text-xl leading-relaxed">
            We use advanced Jaccard Index similarity algorithms to find the perfect mentors for your declared interests and goals.
          </p>
        </div>
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {loading ? (
           Array(8).fill(0).map((_, i) => (
             <div key={i} className="bg-white rounded-[2rem] p-8 h-80 animate-pulse shadow-sm border border-slate-100">
               <div className="flex items-center gap-5 mb-6">
                 <div className="w-[4.5rem] h-[4.5rem] bg-slate-200 rounded-2xl"></div>
                 <div className="flex-1 space-y-3"><div className="h-4 bg-slate-200 rounded-full w-2/3"></div><div className="h-3 bg-slate-200 rounded-full w-1/3"></div></div>
               </div>
               <div className="space-y-4"><div className="h-3 bg-slate-200 rounded-full w-full"></div><div className="h-3 bg-slate-200 rounded-full w-5/6"></div></div>
             </div>
           ))
        ) : matches.length > 0 ? (
          matches.map((item, idx) => (
            <motion.div variants={itemAnim} key={idx} className="bg-white rounded-[2rem] p-7 shadow-xl shadow-slate-200/50 border border-slate-100/50 hover:shadow-2xl hover:shadow-primary-500/10 hover:-translate-y-2 transition-all duration-300 flex flex-col h-full group relative overflow-hidden">
               {/* Match Score Badge */}
              {item.score > 0 && (
                <div className="absolute top-0 right-0 bg-gradient-to-bl from-teal-400 to-primary-500 text-white text-xs font-black px-4 py-2 rounded-bl-2xl shadow-md flex items-center gap-1 z-10">
                  <Star size={12} className="fill-current"/>{Math.round(item.score * 100)}% Match
                </div>
              )}
              
              <div className="flex flex-col items-center text-center mb-6 mt-2 relative z-10">
                  <div className="relative mb-5">
                    <div className="w-24 h-24 bg-gradient-to-tr from-primary-600 to-teal-400 rounded-3xl flex items-center justify-center text-white font-extrabold text-4xl shadow-xl shadow-primary-500/20 group-hover:scale-105 transition-transform duration-500 border-4 border-white">
                      {item.mentor.name.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-xl text-slate-900 group-hover:text-primary-600 transition-colors">{item.mentor.name}</h3>
                    <p className="text-sm font-bold text-slate-500 flex items-center justify-center gap-1.5 mt-1.5"><Briefcase size={14} className="text-primary-400"/> Senior Engineer</p>
                  </div>
              </div>
              
              <p className="text-slate-600 text-[15px] font-medium leading-relaxed mb-6 line-clamp-3 text-center">
                {item.mentor.bio || "Experienced professional passionate about helping others grow in their careers."}
              </p>

              <div className="mb-8 flex flex-wrap justify-center gap-2 mt-auto">
                {item.mentor.skills && item.mentor.skills.slice(0, 3).map((skill, i) => (
                  <span key={i} className="bg-slate-50 text-slate-600 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200">{skill}</span>
                ))}
                {item.mentor.skills.length > 3 && <span className="bg-slate-50 text-slate-400 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200 border-dashed">+{item.mentor.skills.length - 3}</span>}
              </div>

              <div className="mt-auto flex gap-3">
                <button onClick={() => setSelectedUser(item.mentor)} className="flex-1 bg-white border-2 border-slate-100 hover:border-slate-200 text-slate-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                   <Eye size={18}/> View
                </button>
                <button onClick={() => requestMatch(item.mentor._id)} className="flex-[2] bg-slate-900 hover:bg-primary-600 text-white py-3 rounded-xl font-bold text-[15px] flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95 group/btn">
                  <UserPlus size={18} className="group-hover/btn:scale-110 transition-transform"/>
                  Request
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-24 text-center text-slate-500 border-2 border-dashed border-slate-200 rounded-[2rem] bg-white/50 backdrop-blur-sm">
            <h3 className="text-2xl font-extrabold text-slate-800 mb-3">No Mentors Found</h3>
            <p className="text-lg font-medium">Try updating your interests in your profile to find better matches.</p>
          </div>
        )}
      </motion.div>

      {/* View Profile Modal */}
      <AnimatePresence>
        {selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               onClick={() => setSelectedUser(null)}
               className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
               initial={{ opacity: 0, scale: 0.95, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.95, y: 20 }}
               className="bg-white rounded-[2rem] shadow-2xl relative z-10 w-full max-w-2xl overflow-hidden border border-white/50"
            >
               <div className="h-40 bg-gradient-to-r from-primary-600 to-teal-400 relative">
                 <button onClick={() => setSelectedUser(null)} className="absolute top-5 right-5 w-10 h-10 bg-black/10 hover:bg-black/20 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md">
                   <X size={20} />
                 </button>
               </div>
               <div className="px-10 pb-10 relative">
                 <div className="flex justify-between items-end -mt-16 mb-6">
                    <div className="w-32 h-32 bg-white rounded-3xl p-2 shadow-xl shadow-slate-200/50">
                       <div className="w-full h-full bg-gradient-to-tr from-slate-800 to-slate-700 rounded-2xl flex items-center justify-center text-white font-black text-5xl">
                         {selectedUser.name.charAt(0)}
                       </div>
                    </div>
                    <button onClick={() => requestMatch(selectedUser._id)} className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-primary-500/30 transition-all flex items-center gap-2 active:scale-95 mb-2">
                       <UserPlus size={18}/> Request Mentorship
                    </button>
                 </div>
                 
                 <h2 className="text-3xl font-black text-slate-900 mb-2">{selectedUser.name}</h2>
                 <p className="text-primary-600 font-bold flex items-center gap-2 mb-6">
                   <Briefcase size={18}/> Senior Professional
                 </p>

                 <div className="space-y-8">
                   <div>
                     <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-3">About</h4>
                     <p className="text-slate-600 font-medium leading-relaxed">{selectedUser.bio || "This user hasn't added a generic bio yet, but they are eager to connect and share their experiences."}</p>
                   </div>
                   
                   <div>
                     <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-3">Expertise & Skills</h4>
                     <div className="flex flex-wrap gap-2">
                       {selectedUser.skills && selectedUser.skills.length > 0 ? selectedUser.skills.map((skill, i) => (
                         <span key={i} className="bg-primary-50 text-primary-700 font-bold px-4 py-2 rounded-xl border border-primary-100/50">{skill}</span>
                       )) : (
                         <span className="text-slate-500 italic">No specific skills listed.</span>
                       )}
                     </div>
                   </div>
                 </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
