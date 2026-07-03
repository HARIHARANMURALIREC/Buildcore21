"use client";

import { motion } from 'framer-motion';
import { useAuth, Role } from '@/context/AuthContext';
import { Shield, HardHat, Eye, Hexagon } from 'lucide-react';

export default function LoginScreen() {
  const { login } = useAuth();

  const handleLogin = (role: Role) => {
    login(role);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden text-gray-200 font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/5 via-[#050505] to-[#050505] pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-surface/30 backdrop-blur-md border border-white/10 rounded-2xl p-8 relative z-10 shadow-2xl"
      >
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3">
            <Hexagon size={32} className="text-accent fill-accent/20" />
            <h1 className="text-2xl font-black text-white tracking-[0.2em] uppercase">BuildCore<span className="text-accent">.</span></h1>
          </div>
        </div>

        <h2 className="text-center text-sm text-gray-400 font-semibold tracking-widest uppercase mb-8">Select Role to Continue</h2>

        <div className="space-y-4">
          <button 
            onClick={() => handleLogin('Admin')}
            className="w-full bg-surface/50 hover:bg-white/5 border border-white/10 hover:border-accent/50 transition-all p-4 rounded-xl flex items-center gap-4 group"
          >
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center border border-accent/20 group-hover:bg-accent/20 transition-colors">
              <Shield size={20} className="text-accent" />
            </div>
            <div className="text-left flex-1">
              <div className="text-white font-semibold">Admin / PM</div>
              <div className="text-xs text-gray-500">Full access to payments, approvals, and scheduling.</div>
            </div>
          </button>

          <button 
            onClick={() => handleLogin('Supervisor')}
            className="w-full bg-surface/50 hover:bg-white/5 border border-white/10 hover:border-blue-400/50 transition-all p-4 rounded-xl flex items-center gap-4 group"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors">
              <HardHat size={20} className="text-blue-400" />
            </div>
            <div className="text-left flex-1">
              <div className="text-white font-semibold">Site Supervisor</div>
              <div className="text-xs text-gray-500">Log daily reports, update tasks, report incidents.</div>
            </div>
          </button>

          <button 
            onClick={() => handleLogin('Stakeholder')}
            className="w-full bg-surface/50 hover:bg-white/5 border border-white/10 hover:border-purple-400/50 transition-all p-4 rounded-xl flex items-center gap-4 group"
          >
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center border border-purple-500/20 group-hover:bg-purple-500/20 transition-colors">
              <Eye size={20} className="text-purple-400" />
            </div>
            <div className="text-left flex-1">
              <div className="text-white font-semibold">Stakeholder</div>
              <div className="text-xs text-gray-500">View-only access to BIM, tasks, and progress.</div>
            </div>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
