import React from 'react';
import Sidebar from './Sidebar';
import { motion } from 'framer-motion';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-primary-500 selection:text-white">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 lg:p-10 transition-all">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
