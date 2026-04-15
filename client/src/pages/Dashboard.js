import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import axios from 'axios';
import { Target, CheckCircle, Clock, Calendar as CalIcon, ChevronRight, UserPlus, Check, X as CloseIcon, Eye, Briefcase, Star, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import '../App.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  const [fullUser, setFullUser] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [requests, setRequests] = useState([]);
  const [value, onChange] = useState(new Date());
  const [showAllGoals, setShowAllGoals] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const [profileRes, sessionRes, requestRes] = await Promise.all([
          axios.get('http://localhost:5000/api/auth/me', { headers: { 'x-auth-token': token } }),
          axios.get('http://localhost:5000/api/sessions', { headers: { 'x-auth-token': token } }),
          axios.get('http://localhost:5000/api/match/requests', { headers: { 'x-auth-token': token } })
        ]);
        setFullUser(profileRes.data);
        setSessions(sessionRes.data);
        setRequests(requestRes.data);
      } catch (err) {
        console.error("Dashboard err", err);
      }
    };
    fetchData();
  }, []);

  const handleRequestStatus = async (id, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/match/${id}/status`, { status }, { headers: { 'x-auth-token': token } });
      setRequests(requests.map(req => req._id === id ? { ...req, status } : req));
    } catch(err) {
      console.error("Error updating status", err);
    }
  };

  const handleDeleteRequest = async (id) => {
    if (!window.confirm("Are you sure you want to delete this request?")) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/match/${id}`, { headers: { 'x-auth-token': token } });
      setRequests(requests.filter(req => req._id !== id));
    } catch(err) {
      console.error("Error deleting request", err);
    }
  };

  return (
    <Layout>
      <div className="mb-10 lg:mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Welcome back, {user.name?.split(' ')[0]}! 👋</h1>
        <p className="text-slate-500 mt-3 text-lg font-medium">Here's your mentoring overview for today.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          {/* Progress Tracking Widget */}
          <div className="bg-white rounded-[2rem] p-8 shadow-2xl shadow-slate-200/50 border border-slate-100/50">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="p-2.5 bg-primary-50 rounded-xl text-primary-500"><Target size={24} strokeWidth={2.5}/></div>
                Your Goals & Progress
              </h2>
              <button onClick={() => setShowAllGoals(!showAllGoals)} className="text-primary-600 font-bold hover:text-primary-700 transition-colors flex items-center gap-1 group">
                {showAllGoals ? 'View Less' : 'View All'} <ChevronRight size={18} className={`transition-transform duration-300 ${showAllGoals ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
              </button>
            </div>
            
            <div className="space-y-6">
              {fullUser?.goals?.length > 0 ? (showAllGoals ? fullUser.goals : fullUser.goals.slice(0, 3)).map((goal, idx) => (
                <div key={idx} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-slate-800 text-lg">{goal.title}</span>
                    <span className="bg-primary-100 text-primary-700 text-sm font-black px-3 py-1.5 rounded-lg">{goal.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200/60 rounded-full h-3.5 shadow-inner">
                    <div className="bg-gradient-to-r from-primary-400 to-primary-600 h-3.5 rounded-full relative" style={{ width: `${goal.progress}%` }}>
                      <div className="absolute top-0 right-0 bottom-0 left-0 bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] animate-stripes"></div>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-3xl border-2 border-slate-200 border-dashed">
                  <Target size={40} className="mx-auto text-slate-300 mb-4" />
                  <p className="font-bold text-slate-600 mb-2 text-lg">No goals set yet</p>
                  <p className="text-sm">Set your first goal to start tracking progress!</p>
                </div>
              )}
            </div>
          </div>

          {/* Upcoming Sessions */}
          <div className="bg-white rounded-[2rem] p-8 shadow-2xl shadow-slate-200/50 border border-slate-100/50">
             <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="p-2.5 bg-blue-50 rounded-xl text-blue-500"><Clock size={24} strokeWidth={2.5}/></div>
                Upcoming Sessions
              </h2>
            </div>
            <div className="space-y-5">
              {sessions.length > 0 ? sessions.map((sess, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row gap-5 justify-between bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-5">
                    <div className="bg-gradient-to-b from-primary-50 to-slate-50 text-slate-800 p-3 rounded-2xl text-center min-w-[80px] border border-slate-200 shadow-sm">
                      <div className="text-xs font-black uppercase text-primary-600 tracking-wider mb-1">{new Date(sess.date).toLocaleString('default', { month: 'short' })}</div>
                      <div className="text-3xl font-black">{new Date(sess.date).getDate()}</div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{sess.topic}</h3>
                      <p className="text-[15px] text-slate-500 font-medium">
                        with <span className="text-slate-700 font-bold">{sess.participants.filter(p => p._id !== user.id).map(p => p.name).join(', ')}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center whitespace-nowrap">
                    <a href={sess.meetingLink} target="_blank" rel="noreferrer" className="bg-slate-900 hover:bg-primary-600 text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-slate-900/20 hover:shadow-primary-500/30 transition-all w-full sm:w-auto text-center hover:-translate-y-0.5">
                      Join Call
                    </a>
                  </div>
                </div>
              )) : (
                <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-3xl border border-slate-100 border-dashed">
                  <p className="font-bold text-slate-600">No upcoming sessions scheduled.</p>
                </div>
              )}
            </div>
          </div>

          {/* Mentorship Requests Widget */}
          <div className="bg-white rounded-[2rem] p-8 shadow-2xl shadow-slate-200/50 border border-slate-100/50">
             <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="p-2.5 bg-teal-50 rounded-xl text-teal-500"><UserPlus size={24} strokeWidth={2.5}/></div>
                Mentorship Requests
              </h2>
            </div>
            <div className="space-y-4">
              {requests.length > 0 ? requests.map((req) => (
                <div key={req._id} className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">
                      {user.role === 'mentor' ? `Request from ${req.menteeId?.name || 'User'}` : `Request to ${req.mentorId?.name || 'User'}`}
                    </h3>
                    <p className="text-sm font-medium text-slate-500 capitalize flex items-center gap-2 mt-1.5">
                      Status: 
                      <span className={`px-2.5 py-1 ${req.status === 'accepted' ? 'bg-green-100 text-green-700' : req.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'} rounded-lg font-bold text-xs`}>
                        {req.status}
                      </span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setSelectedUser(user.role === 'mentor' ? req.menteeId : req.mentorId)} className="w-12 h-12 bg-white border border-slate-200 text-slate-600 rounded-xl flex items-center justify-center hover:bg-slate-100 hover:text-slate-900 transition-all shadow-sm">
                      <Eye size={22} strokeWidth={2}/>
                    </button>
                    {user.role === 'mentor' && req.status === 'pending' && (
                      <>
                        <button onClick={() => handleRequestStatus(req._id, 'accepted')} className="w-12 h-12 bg-white border border-slate-200 text-green-600 rounded-xl flex items-center justify-center hover:bg-green-500 hover:border-green-500 hover:text-white transition-all shadow-sm"><Check size={22} strokeWidth={3}/></button>
                        <button onClick={() => handleRequestStatus(req._id, 'rejected')} className="w-12 h-12 bg-white border border-slate-200 text-red-600 rounded-xl flex items-center justify-center hover:bg-red-500 hover:border-red-500 hover:text-white transition-all shadow-sm"><CloseIcon size={22} strokeWidth={3}/></button>
                      </>
                    )}
                    <button onClick={() => handleDeleteRequest(req._id)} className="w-12 h-12 bg-white border border-slate-200 text-slate-400 rounded-xl flex items-center justify-center hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-all shadow-sm group">
                      <Trash2 size={20} className="group-hover:scale-110 transition-transform" />
                    </button>
                  </div>
                </div>
              )) : (
                <div className="text-center py-8 text-slate-500 bg-slate-50 rounded-3xl border border-slate-100 border-dashed">
                  <p className="font-bold text-slate-600">No active mentorship requests.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar Widget */}
        <div className="space-y-8">
          <div className="bg-white rounded-[2rem] p-8 shadow-2xl shadow-slate-200/50 border border-slate-100/50">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <CalIcon size={20} className="text-primary-500" />
              Calendar
            </h2>
            <div className="bg-slate-50/50 rounded-3xl p-4 flex justify-center border border-slate-100">
               <Calendar onChange={onChange} value={value} className="border-none w-full max-w-full font-sans !bg-transparent custom-calendar" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-teal-500 via-primary-500 to-primary-700 rounded-[2rem] p-8 shadow-2xl shadow-primary-500/30 text-white relative overflow-hidden group hover:scale-[1.01] transition-transform">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-teal-400/30 rounded-full blur-2xl"></div>
            
            <h2 className="text-2xl font-black mb-3 relative z-10 leading-tight">Find new connections</h2>
            <p className="text-primary-50 text-base mb-8 relative z-10 font-medium leading-relaxed">Explore AI-matched mentors based on your unique interests and goals.</p>
            <button onClick={() => navigate('/matches')} className="w-full bg-white text-primary-700 font-extrabold py-4 px-6 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all relative z-10 hover:-translate-y-1">
              View AI Matches
            </button>
          </div>
        </div>
      </div>

      {/* View Profile Modal */}
      <AnimatePresence>
        {selectedUser && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               onClick={() => setSelectedUser(null)}
               className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
               initial={{ opacity: 0, scale: 0.95, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.95, y: 20 }}
               className="bg-white rounded-[2rem] shadow-2xl relative z-[101] w-full max-w-2xl overflow-hidden border border-white/50"
            >
               <div className={`h-40 bg-gradient-to-r ${selectedUser.role === 'mentor' ? 'from-primary-600 to-teal-400' : 'from-indigo-600 to-blue-400'} relative`}>
                 <button onClick={() => setSelectedUser(null)} className="absolute top-5 right-5 w-10 h-10 bg-black/10 hover:bg-black/20 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md">
                   <CloseIcon size={20} />
                 </button>
               </div>
               <div className="px-10 pb-10 relative">
                 <div className="flex justify-between items-end -mt-16 mb-6">
                    <div className="w-32 h-32 bg-white rounded-3xl p-2 shadow-xl shadow-slate-200/50">
                       <div className="w-full h-full bg-gradient-to-tr from-slate-800 to-slate-700 rounded-2xl flex items-center justify-center text-white font-black text-5xl">
                         {(selectedUser.name || 'U').charAt(0).toUpperCase()}
                       </div>
                    </div>
                 </div>
                 
                 <h2 className="text-3xl font-black text-slate-900 mb-2 capitalize">{selectedUser.name}</h2>
                 <p className="text-primary-600 font-bold flex items-center gap-2 mb-6 capitalize">
                   {selectedUser.role === 'mentor' ? <><Briefcase size={18}/> Mentor</> : <><Star size={18}/> Mentee</>}
                 </p>

                 <div className="space-y-8">
                   <div>
                     <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-3">About</h4>
                     <p className="text-slate-600 font-medium leading-relaxed">{selectedUser.bio || "No bio provided yet."}</p>
                   </div>
                   
                   <div>
                     <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-3">
                       {selectedUser.role === 'mentor' ? 'Expertise & Skills' : 'Interests'}
                     </h4>
                     <div className="flex flex-wrap gap-2">
                       {selectedUser.role === 'mentor' ? (
                         selectedUser.skills && selectedUser.skills.length > 0 ? selectedUser.skills.map((skill, i) => (
                           <span key={i} className="bg-primary-50 text-primary-700 font-bold px-4 py-2 rounded-xl border border-primary-100/50">{skill}</span>
                         )) : <span className="text-slate-500 italic">No specific skills listed.</span>
                       ) : (
                         selectedUser.interests && selectedUser.interests.length > 0 ? selectedUser.interests.map((interest, i) => (
                           <span key={i} className="bg-indigo-50 text-indigo-700 font-bold px-4 py-2 rounded-xl border border-indigo-100/50">{interest}</span>
                         )) : <span className="text-slate-500 italic">No specific interests listed.</span>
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
