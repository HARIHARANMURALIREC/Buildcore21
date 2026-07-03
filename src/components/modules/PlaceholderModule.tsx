"use client";

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface Props {
  title: string;
  icon: LucideIcon;
}

export default function PlaceholderModule({ title, icon: Icon }: Props) {
  return (
    <motion.div 
      key={title}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full h-full bg-[#0a0a0a] flex flex-col items-center justify-center p-10 flex-1 z-10 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/5 via-[#0a0a0a] to-[#0a0a0a] opacity-50"></div>
      
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-24 h-24 rounded-2xl bg-surface/50 border border-white/10 flex items-center justify-center mb-8 backdrop-blur-md">
          <Icon size={40} className="text-accent" />
        </div>
        
        <h1 className="text-3xl font-bold text-white tracking-[0.2em] uppercase mb-4 text-center">{title} Module</h1>
        <p className="text-gray-400 max-w-lg text-center leading-relaxed mb-12">
          This enterprise module is currently under development. In the final version, this area will feature comprehensive {title.toLowerCase()} dashboards, interactive data tables, and premium reporting tools seamlessly integrated with the Digital Twin.
        </p>
        
        {/* Placeholder UI Elements */}
        <div className="flex gap-6 w-full max-w-4xl opacity-70">
           <div className="flex-1 h-40 bg-surface/30 border border-white/5 rounded-xl flex flex-col p-4">
              <div className="w-1/2 h-3 bg-white/10 rounded mb-auto"></div>
              <div className="w-3/4 h-8 bg-accent/20 rounded mt-4"></div>
           </div>
           <div className="flex-[2] h-40 bg-surface/30 border border-white/5 rounded-xl flex flex-col p-4">
              <div className="w-1/4 h-3 bg-white/10 rounded mb-4"></div>
              <div className="w-full h-full bg-white/5 rounded"></div>
           </div>
           <div className="flex-1 h-40 bg-surface/30 border border-white/5 rounded-xl flex flex-col p-4">
              <div className="w-1/2 h-3 bg-white/10 rounded mb-auto"></div>
              <div className="w-full h-8 bg-white/5 rounded mt-4"></div>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
