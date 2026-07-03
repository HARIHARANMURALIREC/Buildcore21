"use client";

import { CheckCircle2, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';

export default function LeftSidebar() {
  const { phases, activePhaseData, activePhaseIndex, setActivePhaseIndex, activeModule } = useAppContext();

  return (
    <AnimatePresence>
      {activeModule === 'BIM' && (
        <motion.aside 
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 340, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="h-full border-r border-white/5 bg-[#0a0a0a] flex flex-col p-6 overflow-y-auto scrollbar-hide shrink-0 z-10"
        >
          <div className="flex flex-col h-full w-[292px]"> {/* Fixed inner width to prevent layout jumping */}
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-[11px] uppercase tracking-[0.15em] font-semibold text-gray-200">SITE OPERATIONS</h2>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-[11px] font-semibold text-accent">Live</span>
          </div>
        </div>

        {/* Project Phase */}
        <div className="mb-8 border-b border-white/5 pb-8">
          <h3 className="text-[10px] uppercase tracking-[0.1em] text-gray-400 mb-4 font-semibold">PROJECT PHASE</h3>
          <div className="flex flex-col gap-1">
            {phases.map((phase, index) => {
              const isCompleted = index < activePhaseIndex;
              const isActive = index === activePhaseIndex;
              
              let progressText = '0%';
              if (isCompleted) progressText = '100%';
              else if (isActive) progressText = 'In Progress';

              return (
                <div 
                  key={phase.id} 
                  onClick={() => setActivePhaseIndex(index)}
                  className={`flex justify-between items-center p-2.5 rounded-lg cursor-pointer transition-colors ${
                    isActive ? 'bg-surface border border-white/5 text-white' : 'hover:bg-white/5 text-gray-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                     <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-accent' : isCompleted ? 'bg-gray-500' : 'bg-transparent border border-gray-600'}`}></div>
                     <span className={`text-sm ${isActive ? 'font-semibold' : 'font-medium'}`}>{phase.label}</span>
                  </div>
                  <span className={`text-[10px] ${isActive ? 'text-accent' : 'text-gray-600'}`}>{progressText}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Today's Tasks */}
        <div className="mb-8">
          <div className="flex justify-between items-end mb-4">
             <h3 className="text-[10px] uppercase tracking-[0.1em] text-gray-400 font-semibold">TODAY'S TASKS</h3>
             <span className="text-[10px] text-gray-500">{activePhaseData.tasks.length} Tasks</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div 
              key={`tasks-${activePhaseData.id}`}
              className="flex flex-col gap-4"
            >
              {activePhaseData.tasks.map((task, idx) => (
                <motion.div 
                  key={task.id} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: idx * 0.1, duration: 0.3 }}
                  className="flex gap-3 items-start"
                >
                   <div className="mt-1 flex-shrink-0 w-4 h-4 rounded-sm border border-gray-600 flex items-center justify-center">
                     {task.progress === 100 && <CheckCircle2 size={12} className="text-accent" />}
                   </div>
                   <div className="flex-1">
                     <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-gray-300 font-medium">{task.text}</span>
                        <Settings size={14} className="text-gray-600 cursor-pointer" />
                     </div>
                     <div className="flex items-center gap-3">
                        <span className="text-[10px] text-accent font-medium">{task.status}</span>
                        <div className="flex-1 h-1 bg-surface rounded-full overflow-hidden">
                           <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${task.progress}%` }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className="h-full bg-accent rounded-full" 
                           />
                        </div>
                        <span className="text-[10px] text-gray-400">{task.progress}%</span>
                     </div>
                   </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Labor Count (Chart) */}
        <div className="mt-auto">
          <div className="flex justify-between items-end mb-4">
             <h3 className="text-[10px] uppercase tracking-[0.1em] text-gray-400 font-semibold">TODAY'S LABOR COUNT</h3>
             <span className="text-xs font-semibold text-accent">+12%</span>
          </div>
          <div className="w-full h-20 bg-surface/30 rounded-lg relative border border-white/5 flex items-end">
            <div className="absolute left-6 top-0 w-[calc(100%-24px)] h-full overflow-hidden">
               <svg className="w-full h-full" viewBox="0 0 250 80" preserveAspectRatio="none">
                 <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="0%" stopColor="#00FF87" stopOpacity="0.2" />
                       <stop offset="100%" stopColor="#00FF87" stopOpacity="0" />
                    </linearGradient>
                 </defs>
                 <motion.path 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   transition={{ duration: 1 }}
                   d="M 0 60 Q 20 40, 40 50 T 80 30 T 120 40 T 160 20 T 200 30 T 240 10 L 250 10 L 250 80 L 0 80 Z" 
                   fill="url(#chartGradient)" 
                 />
                 <motion.path 
                   initial={{ pathLength: 0 }}
                   animate={{ pathLength: 1 }}
                   transition={{ duration: 1.5, ease: "easeOut" }}
                   d="M 0 60 Q 20 40, 40 50 T 80 30 T 120 40 T 160 20 T 200 30 T 240 10 L 250 10" 
                   fill="none" 
                   stroke="#00FF87" 
                   strokeWidth="2" 
                 />
               </svg>
               <div className="absolute right-0 top-[35%] bg-accent text-black text-[9px] font-bold px-1.5 py-0.5 rounded">186</div>
            </div>
          </div>
        </div>
      </div>
    </motion.aside>
      )}
    </AnimatePresence>
  );
}
