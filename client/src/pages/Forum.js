import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';
import { MessageSquare, ThumbsUp, MessageCircle, Clock, Search, Edit3 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'framer-motion';

export default function Forum() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [replyContent, setReplyContent] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/forums', {
        headers: { 'x-auth-token': token }
      });
      setPosts(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/forums', newPost, {
        headers: { 'x-auth-token': token }
      });
      setNewPost({ title: '', content: '' });
      fetchPosts();
    } catch (err) {
      alert('Error creating post');
    }
  };

  const handleReply = async (postId) => {
    if (!replyContent[postId]) return;
    try {
      const token = localStorage.getItem('token');
      await axios.post(`http://localhost:5000/api/forums/${postId}/reply`, { content: replyContent[postId] }, {
        headers: { 'x-auth-token': token }
      });
      setReplyContent({ ...replyContent, [postId]: '' });
      fetchPosts();
    } catch (err) {
      alert('Error replying');
    }
  };

  return (
    <Layout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 flex items-center gap-3 tracking-tight">
            Community Hub
          </h1>
          <p className="text-slate-500 mt-2 text-lg font-medium">Ask questions, share experiences, and connect with peers.</p>
        </div>
        <div className="w-full md:w-80 relative">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20}/>
           <input type="text" placeholder="Search discussions..." className="w-full pl-12 pr-5 py-4 rounded-2xl bg-white border border-slate-200 outline-none focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10 transition-all font-medium text-slate-700 shadow-sm"/>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-6">
          {loading ? (
             <div className="text-center py-20 bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50">
               <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mx-auto mb-4"></div>
               <p className="text-slate-500 font-bold">Loading amazing discussions...</p>
             </div>
          ) : posts.map((post, idx) => (
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: idx * 0.1 }}
               key={post._id} 
               className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100 hover:shadow-2xl hover:shadow-slate-300/40 transition-all duration-300"
            >
              <div className="flex items-start gap-5 mb-6">
                <div className="w-[3.5rem] h-[3.5rem] bg-gradient-to-tr from-slate-800 to-slate-700 rounded-2xl flex items-center justify-center font-extrabold text-white text-xl shadow-md border border-slate-600">
                  {post.userId?.name?.charAt(0) || 'A'}
                </div>
                <div className="flex-1 mt-1">
                  <h3 className="text-xl font-extrabold text-slate-900 mb-2 leading-tight cursor-pointer hover:text-primary-600 transition-colors">{post.title}</h3>
                  <div className="flex items-center gap-3 text-sm text-slate-500 font-bold">
                    <span className="text-slate-700">{post.userId?.name || 'Anonymous'}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span className="flex items-center gap-1.5"><Clock size={14} className="opacity-70"/> {formatDistanceToNow(new Date(post.createdAt))} ago</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-50/70 rounded-2xl p-6 mb-8 text-slate-700 leading-relaxed font-medium text-[15px] border border-slate-100">
                {post.content}
              </div>

              {/* Interaction Bar */}
              <div className="flex items-center gap-6 mb-8 px-2">
                <button className="flex items-center gap-2 text-primary-600 bg-primary-50 px-4 py-2 rounded-lg font-bold hover:bg-primary-100 transition-colors">
                  <MessageCircle size={18} strokeWidth={2.5}/> {post.replies?.length || 0} Replies
                </button>
                <button className="flex items-center gap-2 text-slate-500 font-bold hover:text-slate-700 transition-colors">
                  <ThumbsUp size={18} strokeWidth={2.5}/> Like
                </button>
              </div>

              {/* Replies Section */}
              <div className="space-y-5 mb-8 relative pl-5 md:pl-8">
                <div className="absolute left-[0.875rem] md:left-[1.625rem] top-2 bottom-5 w-0.5 bg-slate-100 rounded-full"></div>
                {post.replies && post.replies.map((reply, i) => (
                  <div key={i} className="flex gap-4 relative">
                    <div className="absolute -left-5 top-5 w-6 h-0.5 bg-slate-100"></div>
                    <div className="w-[2.5rem] h-[2.5rem] bg-gradient-to-tr from-primary-500 to-teal-400 rounded-xl flex items-center justify-center font-bold text-white text-sm shadow-sm border border-white shrink-0 z-10">
                       {(reply.userId?.name || 'A').charAt(0)}
                    </div>
                    <div className="bg-white border border-slate-100 shadow-sm shadow-slate-200/50 rounded-2xl p-5 flex-1 hover:border-slate-200 transition-colors">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-[15px] text-slate-900">{reply.userId?.name || 'User'}</span>
                        <span className="text-xs text-slate-400 font-bold flex items-center gap-1">
                          <Clock size={12}/> {formatDistanceToNow(new Date(reply.createdAt))}
                        </span>
                      </div>
                      <p className="text-slate-600 text-[14px] font-medium leading-relaxed">{reply.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-6 border-t border-slate-100 pt-7 relative group">
                <input 
                  type="text" 
                  value={replyContent[post._id] || ''}
                  onChange={(e) => setReplyContent({ ...replyContent, [post._id]: e.target.value })}
                  placeholder="Write a helpful reply..." 
                  className="flex-1 px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all font-medium text-slate-800 placeholder:text-slate-400"
                />
                <button onClick={() => handleReply(post._id)} className="bg-slate-900 hover:bg-primary-600 text-white px-8 rounded-2xl font-bold transition-all shadow-lg active:scale-95">
                  Reply
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Create Post Form */}
        <div className="xl:sticky top-10">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2rem] p-8 shadow-2xl text-white relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl mix-blend-screen"></div>
            
            <h2 className="text-2xl font-black mb-8 flex items-center gap-3 relative z-10">
              <div className="bg-white/10 p-2.5 rounded-xl border border-white/20">
                 <Edit3 size={20} className="text-primary-300" />
              </div>
              Start a Topic
            </h2>
            <form onSubmit={handleCreatePost} className="space-y-5 relative z-10">
              <div>
                <label className="block text-[13px] font-black tracking-widest uppercase text-slate-400 mb-2.5">Topic Title</label>
                <input 
                  required
                  type="text" 
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  placeholder="What's on your mind?" 
                  className="w-full px-5 py-4 rounded-xl bg-slate-900/50 border border-slate-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 outline-none transition-all text-white placeholder:text-slate-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-[13px] font-black tracking-widest uppercase text-slate-400 mb-2.5">Details</label>
                <textarea 
                  required
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  placeholder="Explain your thought or question in more context..." 
                  rows={5}
                  className="w-full px-5 py-4 rounded-xl bg-slate-900/50 border border-slate-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 outline-none transition-all text-white placeholder:text-slate-500 font-medium resize-none leading-relaxed"
                />
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                className="w-full bg-primary-500 hover:bg-primary-400 text-white font-extrabold py-4 rounded-xl shadow-lg shadow-primary-500/30 transition-colors uppercase tracking-widest text-[13px] mt-4"
              >
                Post Topic
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
