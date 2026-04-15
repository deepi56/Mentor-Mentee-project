import React, { useEffect, useState, useRef } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';
import io from 'socket.io-client';
import { Send, Users, Sparkles, Circle, CheckCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [socket, setSocket] = useState(null);
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const scrollRef = useRef();
  const [activeChat, setActiveChat] = useState(1);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const s = io('http://localhost:5000');
    setSocket(s);
    
    if (user.id) s.emit("join_chat", user.id);

    s.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => s.disconnect();
  }, [user.id]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if(!newMessage.trim()) return;

    const data = {
      text: newMessage,
      senderId: user.id,
      receiverId: `mock_receiver_${activeChat}`,
      timestamp: Date.now()
    };
    
    socket?.emit("send_message", data);
    setMessages(prev => [...prev, data]);
    setNewMessage('');
    
    // Interactive: Simulate a realistic delayed response
    setIsTyping(true);
    setTimeout(() => {
      const responses = [
        "That sounds great!",
        "I totally agree with you.",
        "Let's schedule a time to talk more about this.",
        "Could you clarify that a bit?",
        "Awesome, looking forward to it!"
      ];
      const botReply = {
        text: responses[Math.floor(Math.random() * responses.length)],
        senderId: `mock_receiver_${activeChat}`,
        receiverId: user.id,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, botReply]);
      setIsTyping(false);
    }, 1500 + Math.random() * 2000); // Random delay between 1.5s and 3.5s
  };

  return (
    <Layout>
      <div className="flex h-[calc(100vh-6rem)] bg-white/80 backdrop-blur-3xl rounded-[2.5rem] shadow-2xl shadow-primary-900/10 border border-white overflow-hidden font-sans">
        {/* Sidebar Contacts */}
        <div className="w-[340px] border-r border-slate-100/60 bg-slate-50/50 flex flex-col pt-2">
          <div className="p-8 pb-6">
            <h2 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3 tracking-tight">
              Messages
              <div className="bg-primary-100 text-primary-600 text-[11px] font-black px-2.5 py-1 rounded-full shadow-sm">3 NEW</div>
            </h2>
            <div className="mt-6">
               <input 
                  type="text" 
                  placeholder="Search messages..." 
                  className="w-full py-3.5 px-5 bg-white border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10 rounded-xl outline-none transition-all text-sm font-medium placeholder:text-slate-400 shadow-sm"
               />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-4 space-y-2.5 pb-4">
            {[1, 2, 3].map(i => {
              const active = activeChat === i;
              return (
              <motion.div 
                 whileHover={{ scale: 1.02 }}
                 whileTap={{ scale: 0.98 }}
                 onClick={() => setActiveChat(i)}
                 key={i} 
                 className={`flex items-center gap-4 p-4 rounded-[1.25rem] cursor-pointer transition-all border ${active ? 'bg-primary-600 hover:bg-primary-500 shadow-lg shadow-primary-500/30 border-transparent text-white' : 'bg-white hover:bg-slate-50 border-slate-100 hover:border-slate-200'}`}
              >
                <div className="relative">
                   <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-extrabold text-xl shadow-md border-2 border-white/20 ${active ? 'bg-white/20 text-white' : 'bg-gradient-to-tr from-primary-500 to-teal-400 text-white'}`}>
                     U{i}
                   </div>
                   {i === 1 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full"></span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className={`font-bold text-[15px] truncate ${active ? 'text-white' : 'text-slate-900'}`}>UX Designer {i}</h4>
                    <span className={`text-[11px] font-bold ${active ? 'text-primary-100' : 'text-slate-400'}`}>10:2{i} AM</span>
                  </div>
                  <p className={`text-[13px] font-medium truncate ${active ? 'text-primary-50' : 'text-slate-500'}`}>Hey, how about our next session?</p>
                </div>
              </motion.div>
            )})}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-slate-50/20 relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,theme(colors.primary.100)_0%,transparent_50%)] opacity-30 pointer-events-none"></div>

          <div className="px-8 py-6 border-b border-slate-100/80 bg-white/80 backdrop-blur-md flex items-center justify-between z-10 sticky top-0">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="w-[3.25rem] h-[3.25rem] bg-gradient-to-tr from-teal-400 to-primary-500 rounded-2xl flex items-center justify-center font-extrabold text-white text-xl shadow-xl shadow-teal-500/20 border-2 border-white">
                  U{activeChat}
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-[3px] border-white rounded-full"></div>
              </div>
              <div className="leading-tight">
                <h3 className="font-extrabold text-xl text-slate-900">UX Designer {activeChat}</h3>
                <p className="text-[13px] text-green-600 font-bold flex items-center gap-1.5 mt-0.5">Active now</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-6 relative z-10 w-full">
            <AnimatePresence>
            {messages.map((msg, i) => {
              const isMine = msg.senderId === user.id;
              return (
              <motion.div 
                 initial={{ opacity: 0, scale: 0.9, y: 10, transformOrigin: isMine ? 'bottom right' : 'bottom left' }}
                 animate={{ opacity: 1, scale: 1, y: 0 }}
                 key={i} 
                 className={`flex max-w-[70%] group ${isMine ? 'ml-auto' : 'mr-auto'}`}
              >
                <div className={`p-4 rounded-[1.5rem] shadow-sm relative transition-all duration-300 group-hover:shadow-md ${
                  isMine 
                    ? 'bg-primary-600 text-white rounded-br-sm bg-gradient-to-bl from-primary-500 to-primary-600 shadow-primary-500/20' 
                    : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-slate-200/50'
                }`}>
                  <p className="text-[15px] font-medium leading-relaxed drop-shadow-sm px-1 py-0.5">{msg.text}</p>
                  <div className={`text-[10px] font-bold mt-2 flex items-center justify-end gap-1 ${isMine ? 'text-primary-200' : 'text-slate-400'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} {isMine && <CheckCheck size={14}/>}
                  </div>
                  
                  {/* Interactive: Hover reactions */}
                  <div className={`absolute top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 ${isMine ? '-left-12' : '-right-12'}`}>
                    <button className="w-8 h-8 bg-white shadow-md border border-slate-100 rounded-full flex items-center justify-center text-lg hover:scale-110 hover:bg-slate-50 transition-all">
                      ❤️
                    </button>
                  </div>
                </div>
              </motion.div>
            )})}
            
            {/* Typing Indicator */}
            {isTyping && (
                <motion.div 
                   initial={{ opacity: 0, scale: 0.9, y: 10, transformOrigin: 'bottom left' }}
                   animate={{ opacity: 1, scale: 1, y: 0 }}
                   className="flex max-w-[70%] mr-auto"
                >
                  <div className="p-5 px-6 rounded-[1.5rem] bg-white border border-slate-200 rounded-bl-sm shadow-sm flex gap-1.5 items-center">
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2.5 h-2.5 bg-slate-300 rounded-full"/>
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2.5 h-2.5 bg-slate-300 rounded-full"/>
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2.5 h-2.5 bg-slate-300 rounded-full"/>
                  </div>
                </motion.div>
            )}
            </AnimatePresence>
            <div ref={scrollRef} style={{ float:"left", clear: "both", paddingBottom: "20px" }} />
          </div>

          <div className="p-6 bg-white border-t border-slate-100 z-10">
            <form onSubmit={sendMessage} className="flex relative items-end group shadow-sm bg-slate-50 hover:bg-white rounded-[2rem] border-2 border-slate-200 focus-within:border-primary-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-primary-500/10 transition-all p-2 pr-2.5">
              <input 
                type="text" 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message..." 
                className="flex-1 py-3 px-6 bg-transparent outline-none font-medium text-slate-800 placeholder:text-slate-400 text-base resize-none"
              />
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit" 
                className="w-[3.25rem] h-[3.25rem] shrink-0 bg-primary-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-xl shadow-primary-500/30 transition-all ml-3 self-center hover:bg-primary-500 active:bg-primary-700"
              >
                <Send size={18} className="translate-x-[1px] translate-y-[-1px]" strokeWidth={2.5}/>
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
