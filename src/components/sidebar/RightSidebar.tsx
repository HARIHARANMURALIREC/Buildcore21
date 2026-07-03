"use client";

import { useState } from 'react';
import { ArrowRight, MapPin, Check, Camera, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';

export default function RightSidebar() {
  const { activePhaseData, setActiveModule, dailyReports, setDailyReports, phases, completeTaskFromReport, inventoryItems, updateInventoryItem, addNotification } = useAppContext();
  const { currentUser } = useAuth();
  const financials = activePhaseData.financials;

  // Form State
  const [supervisor, setSupervisor] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [activities, setActivities] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState('');
  const [usedInventoryId, setUsedInventoryId] = useState('');
  const [usedInventoryQty, setUsedInventoryQty] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const allTasks = phases.flatMap(p => p.tasks);
  const activeTasks = allTasks.filter(t => t.status !== 'Done');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supervisor || !activities) return;

    const newReport = {
      id: Date.now(),
      date,
      supervisor,
      activities,
      status: 'Pending Approval' as const,
      photoUrl: photo || undefined,
      taskId: selectedTaskId ? parseInt(selectedTaskId) : undefined,
      inventoryUsage: usedInventoryId && usedInventoryQty ? { itemId: usedInventoryId, qty: Number(usedInventoryQty) } : undefined
    };

    setDailyReports([newReport, ...dailyReports]);
    addNotification(`New Daily Report logged by ${supervisor}`, 'info');

    setSupervisor('');
    setActivities('');
    setPhoto(null);
    setSelectedTaskId('');
    setUsedInventoryId('');
    setUsedInventoryQty('');
    
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <aside className="w-[380px] h-full border-l border-white/5 bg-[#0a0a0a] flex flex-col p-6 overflow-y-auto scrollbar-hide shrink-0 z-10">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-[11px] uppercase tracking-[0.15em] font-semibold text-gray-200">FINANCIAL & PROCUREMENT</h2>
        <span 
          onClick={() => setActiveModule('Projects')}
          className="text-[11px] font-semibold text-accent cursor-pointer hover:underline"
        >
          View Details
        </span>
      </div>

      {/* BOQ Summary */}
      <div className="mb-8">
        <div className="flex justify-between items-end mb-4">
           <h3 className="text-[10px] uppercase tracking-[0.1em] text-gray-400 font-semibold">BOQ SUMMARY (IS 1200)</h3>
           <span className="text-[10px] text-gray-500">Phase: {activePhaseData.label}</span>
        </div>
        
        <AnimatePresence mode="wait">
          <motion.div 
            key={`fin-${activePhaseData.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-surface/50 border border-white/5 rounded-lg p-3">
                 <div className="text-[10px] text-gray-500 mb-1">Total Estimated Cost</div>
                 <div className="text-xl font-semibold text-white">{financials.estimatedCost}</div>
              </div>
              <div className="bg-surface/50 border border-white/5 rounded-lg p-3">
                 <div className="text-[10px] text-gray-500 mb-1">Committed Cost</div>
                 <div className="text-xl font-semibold text-white">{financials.committedCost}</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] text-gray-300 mb-2">
               <span>Budget Usage</span>
               <span>{financials.budgetUsage}%</span>
            </div>
            <div className="w-full h-1.5 bg-surface rounded-full mb-6 overflow-hidden">
               <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(financials.budgetUsage, 100)}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`h-full ${financials.budgetUsage > 100 ? 'bg-red-500' : 'bg-accent'}`}
               ></motion.div>
            </div>

            {/* Table */}
            <div className="w-full mb-4">
              <div className="flex text-[9px] uppercase text-gray-500 mb-3 font-semibold tracking-wider">
                 <div className="w-[35%]">Item (IS 1200)</div>
                 <div className="w-[18%] text-right">Qty</div>
                 <div className="w-[12%] text-right">Unit</div>
                 <div className="w-[18%] text-right">Rate (₹)</div>
                 <div className="w-[17%] text-right">Amount (₹)</div>
              </div>
              <div className="flex flex-col gap-3">
                {financials.boqItems.map((item: any, idx: number) => (
                  <motion.div 
                    key={`${activePhaseData.id}-${idx}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.3 }}
                    className="flex text-[10px] text-gray-300 items-center"
                  >
                     <div className="w-[35%] truncate pr-2" title={item.name}>{item.name}</div>
                     <div className="w-[18%] text-right">{item.qty}</div>
                     <div className="w-[12%] text-right text-gray-500">{item.unit}</div>
                     <div className="w-[18%] text-right">{item.rate}</div>
                     <div className="w-[17%] text-right">{item.amount}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex justify-between border-t border-white/5 pt-3 mb-4">
               <span className="text-sm font-semibold text-white">Total</span>
               <span className="text-sm font-semibold text-accent">{financials.totalAmount}</span>
            </div>
          </motion.div>
        </AnimatePresence>
        
        <div 
          onClick={() => setActiveModule('Projects')}
          className="flex justify-between items-center text-xs text-gray-400 cursor-pointer hover:text-white transition-colors"
        >
           <span>View full BOQ</span>
           <ArrowRight size={14} />
        </div>
      </div>

      {/* Vendor Logistics */}
      <div className="mb-8">
        <div className="flex justify-between items-end mb-4">
           <h3 className="text-[10px] uppercase tracking-[0.1em] text-gray-400 font-semibold">VENDOR LOGISTICS</h3>
           <div className="flex items-center gap-1">
             <span className="text-[10px] text-accent">Live Tracking</span>
             <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse"></span>
           </div>
        </div>
        
        <div className="flex items-center gap-4 text-[10px] text-gray-400 mb-4">
           <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-accent rounded-sm"></span>Cement</div>
           <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-blue-500 rounded-sm"></span>Steel</div>
           <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-orange-500 rounded-sm"></span>Bricks</div>
           <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-yellow-500 rounded-sm"></span>Sand</div>
        </div>

        {/* Map Placeholder */}
        <div className="w-full h-48 bg-surface/30 rounded-lg relative overflow-hidden border border-white/5 group cursor-pointer">
           <svg className="absolute inset-0 w-full h-full opacity-80 group-hover:opacity-100 transition-opacity" viewBox="0 0 300 150">
             <path d="M 50 80 Q 80 50, 120 60 T 180 80 T 250 110" fill="none" stroke="#222" strokeWidth="2" strokeDasharray="4 4" />
             <path d="M 50 80 Q 80 120, 120 130 T 250 110" fill="none" stroke="#222" strokeWidth="2" strokeDasharray="4 4" />
             <path d="M 120 60 L 180 80 L 250 110" fill="none" stroke="#00FF87" strokeWidth="2" />
             <path d="M 50 80 L 80 120 L 150 130 L 250 110" fill="none" stroke="#3b82f6" strokeWidth="2" />
             
             {/* Nodes */}
             <circle cx="120" cy="60" r="4" fill="#fff" stroke="#333" strokeWidth="2" />
             <circle cx="50" cy="80" r="4" fill="#fff" stroke="#333" strokeWidth="2" />
             <circle cx="250" cy="110" r="5" fill="#f59e0b" stroke="#333" strokeWidth="2" />
             
             {/* Trucks */}
             <motion.rect 
                animate={{ x: [0, 5, 0] }} 
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                x="175" y="75" width="10" height="10" rx="2" fill="#00FF87" 
             />
             <motion.rect 
                animate={{ x: [0, -5, 0] }} 
                transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                x="145" y="125" width="10" height="10" rx="2" fill="#3b82f6" 
             />
           </svg>
           
           {/* Labels */}
           <div className="absolute top-[30%] left-[25%] text-[9px] text-gray-300">
              Red Hills<br/><span className="text-gray-500">Supplier</span>
           </div>
           <div className="absolute top-[45%] left-[5%] text-[9px] text-gray-300">
              Ambattur<br/><span className="text-gray-500">Transit Hub</span>
           </div>
           <div className="absolute top-[65%] left-[70%] text-[9px] text-gray-300">
              Site Location<br/><span className="text-gray-500">Oceanview...</span>
           </div>
           
           {/* Badges */}
           <div className="absolute top-[48%] left-[62%] bg-accent/20 text-accent text-[8px] font-bold px-1.5 py-0.5 rounded-full border border-accent/30">25 min</div>
           <div className="absolute top-[85%] left-[55%] bg-orange-500/20 text-orange-400 text-[8px] font-bold px-1.5 py-0.5 rounded-full border border-orange-500/30">18 min</div>
           <div className="absolute top-[42%] left-[22%] bg-blue-500/20 text-blue-400 text-[8px] font-bold px-1.5 py-0.5 rounded-full border border-blue-500/30">32 min</div>
        </div>
      </div>

      {/* Daily Report Log Input */}
      {currentUser?.role !== 'Stakeholder' && (
        <div className="mt-2 border-t border-white/5 pt-6 pb-6">
          <h3 className="text-[10px] uppercase tracking-[0.1em] text-gray-400 font-semibold mb-4">Log Daily Activity</h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-gray-500 mb-1">Supervisor Name</label>
                <input 
                  type="text"
                  required
                  value={supervisor}
                  onChange={(e) => setSupervisor(e.target.value)}
                  className="w-full bg-surface/50 border border-white/10 rounded px-3 py-2 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-accent"
                  placeholder="e.g. Sunil Sharma"
                />
              </div>
              <div>
                <label className="block text-[10px] text-gray-500 mb-1">Date</label>
                <input 
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-surface/50 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-accent"
                />
              </div>
            </div>
            <div className="mb-1">
              <label className="block text-[10px] text-gray-500 mb-1">Associated Task (Optional)</label>
              <select
                value={selectedTaskId}
                onChange={(e) => setSelectedTaskId(e.target.value)}
                className="w-full bg-surface/50 border border-white/10 rounded px-3 py-2 text-xs text-gray-300 focus:outline-none focus:border-accent appearance-none cursor-pointer"
              >
                <option value="">-- None --</option>
                {activeTasks.map(t => (
                  <option key={t.id} value={t.id}>{t.text}</option>
                ))}
              </select>
            </div>
            <div className="mb-1 p-3 bg-surface/30 border border-white/5 rounded">
              <label className="block text-[10px] text-gray-400 font-semibold mb-2 uppercase tracking-wider">Inventory Usage (Optional)</label>
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <select
                    value={usedInventoryId}
                    onChange={(e) => setUsedInventoryId(e.target.value)}
                    className="w-full bg-surface/80 border border-white/10 rounded px-2 py-1.5 text-xs text-gray-300 focus:outline-none focus:border-accent appearance-none cursor-pointer"
                  >
                    <option value="">-- Material --</option>
                    {inventoryItems.map(item => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-1">
                  <input 
                    type="number"
                    placeholder="Qty"
                    value={usedInventoryQty}
                    onChange={(e) => setUsedInventoryQty(e.target.value)}
                    className="w-full bg-surface/80 border border-white/10 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-accent placeholder:text-gray-600"
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">Activity Log</label>
              <textarea 
                required
                value={activities}
                onChange={(e) => setActivities(e.target.value)}
                className="w-full bg-surface/50 border border-white/10 rounded px-3 py-2 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-accent resize-none h-20"
                placeholder="Describe work completed today..."
              />
            </div>
            <div className="flex items-center gap-2">
              <button 
                type="button"
                onClick={() => setPhoto('/site_progress_1782380759766.png')}
                className={`flex-1 border transition-colors text-xs py-2 rounded flex items-center justify-center gap-2 ${photo ? 'bg-accent/10 border-accent/30 text-accent' : 'bg-surface/50 border-white/10 hover:bg-white/5 text-gray-400'}`}
              >
                <Camera size={14} />
                {photo ? 'Photo Attached' : 'Attach Photo'}
              </button>
              {photo && (
                <div className="w-8 h-8 rounded border border-accent/30 overflow-hidden relative group shrink-0">
                   <img src={photo} alt="Attached" className="w-full h-full object-cover" />
                   <div onClick={() => setPhoto(null)} className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity text-red-400 font-bold">×</div>
                </div>
              )}
            </div>
            <button 
              type="submit"
              className="w-full bg-accent/10 hover:bg-accent/20 border border-accent/30 text-accent text-xs font-semibold py-2 rounded transition-colors flex items-center justify-center gap-2"
            >
              {showSuccess ? <><Check size={14} /> Logged Successfully</> : 'Submit Report'}
            </button>
          </form>
        </div>
      )}

    </aside>
  );
}
