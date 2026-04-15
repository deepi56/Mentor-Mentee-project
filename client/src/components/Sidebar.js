import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Users, MessageSquare, LayoutDashboard, LogOut, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/matches', icon: Users, label: 'Matches' },
    { path: '/chat', icon: MessageSquare, label: 'Messages' },
    { path: '/forum', icon: Home, label: 'Community' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <aside className="fixed left-0 top-0 w-64 h-full bg-slate-900 border-r border-slate-800 flex flex-col z-50 shadow-2xl overflow-y-auto selection:bg-slate-700">
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-primary-900/40 to-transparent pointer-events-none"></div>
      
      <div className="p-8 pb-4 relative z-10">
        <Link to="/dashboard" className="flex items-center gap-4 text-white hover:opacity-90 transition-opacity mb-10">
          <div className="w-12 h-12 bg-gradient-to-tr from-primary-600 to-teal-400 rounded-2xl flex items-center justify-center font-bold text-2xl shadow-lg shadow-primary-500/30 border border-white/10">
            <Sparkles strokeWidth={2} size={24} className="text-white"/>
          </div>
          <span className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
            MMatch
          </span>
        </Link>

        <nav className="space-y-2.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className="relative flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-bold group overflow-hidden"
              >
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-500 shadow-md"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {!isActive && (
                   <div className="absolute inset-0 bg-slate-800/0 group-hover:bg-slate-800/50 transition-colors"></div>
                )}
                <Icon size={22} className={`relative z-10 ${isActive ? "text-white" : "text-slate-400 group-hover:text-primary-400"} transition-colors`} />
                <span className={`relative z-10 ${isActive ? "text-white" : "text-slate-300 group-hover:text-white"} transition-colors`}>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 relative z-10">
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl p-4 backdrop-blur-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center font-bold text-white uppercase text-lg border-2 border-slate-600 shadow-inner">
              {user.name ? user.name.charAt(0) : 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-base font-bold text-white truncate">{user.name}</p>
              <span className="inline-block px-2 py-0.5 rounded-md bg-primary-500/20 text-primary-400 text-xs font-bold uppercase tracking-wider capitalize mt-1">
                {user.role}
              </span>
            </div>
          </div>
          
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl hover:bg-red-500/10 transition-all font-bold text-slate-400 hover:text-red-400 group">
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}
