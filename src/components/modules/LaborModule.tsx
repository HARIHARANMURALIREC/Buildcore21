"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { Users, UserCheck, UserX, UserCog, Plus, X } from 'lucide-react';

export default function LaborModule() {
  const { labors, setLabors, processLaborPayment, addNotification } = useAppContext();
  const { currentUser } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Skilled' | 'Unskilled' | 'Operator' | 'Supervisor'>('All');
  const [paymentAmounts, setPaymentAmounts] = useState<{[key: number]: string}>({});
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [newWorkerName, setNewWorkerName] = useState('');
  const [newWorkerCategory, setNewWorkerCategory] = useState<'Skilled' | 'Unskilled' | 'Operator' | 'Supervisor'>('Unskilled');

  const totalWorkers = labors.length;
  const activeWorkers = labors.filter(l => l.status === 'Active').length;
  const absentWorkers = labors.filter(l => l.status === 'Absent').length;

  const categories = ['All', 'Skilled', 'Unskilled', 'Operator', 'Supervisor'];

  const filteredLabors = labors.filter(l => selectedCategory === 'All' || l.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'Skilled': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Unskilled': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'Operator': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'Supervisor': return 'bg-accent/10 text-accent border-accent/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const handleAddWorker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkerName) return;
    const newWorker = {
      id: Date.now(),
      name: newWorkerName,
      category: newWorkerCategory,
      trade: newWorkerCategory === 'Skilled' ? 'Mason' : newWorkerCategory === 'Operator' ? 'Crane Operator' : 'General Helper',
      status: 'Active' as const,
      shift: 'Day' as const,
      dailyWage: newWorkerCategory === 'Skilled' ? 800 : newWorkerCategory === 'Unskilled' ? 500 : 1200,
      daysWorked: 0,
      totalPaid: 0
    };
    setLabors([...labors, newWorker]);
    addNotification(`Added ${newWorkerName} to Workforce`, 'success');
    setShowAddModal(false);
    setNewWorkerName('');
  };

  const handlePayment = (laborId: number) => {
    const amount = parseFloat(paymentAmounts[laborId]);
    if (amount && amount > 0) {
      processLaborPayment(laborId, amount);
      setPaymentAmounts(prev => ({...prev, [laborId]: ''}));
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full bg-[#0a0a0a] flex flex-col p-8 overflow-y-auto relative z-10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/5 via-[#0a0a0a] to-[#0a0a0a] pointer-events-none"></div>
      
      {/* Header */}
      <div className="flex justify-between items-end mb-8 relative z-10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-[0.1em] uppercase">Workforce / Labor</h1>
          <p className="text-gray-400 mt-2 text-sm">Manage site personnel, categorizations, and attendance.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-accent text-black px-5 py-2.5 rounded-md font-semibold text-sm hover:bg-accent/90 transition-colors shadow-[0_0_15px_rgba(0,255,135,0.3)] flex items-center gap-2"
        >
          <Plus size={16} /> Add Worker
        </button>
      </div>

      <AnimatePresence>
        {showAddModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-surface border border-white/10 p-6 rounded-xl w-full max-w-md shadow-2xl relative"
            >
              <button 
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <X size={20} />
              </button>
              <h2 className="text-xl font-bold text-white mb-6 tracking-wide">Add New Worker</h2>
              <form onSubmit={handleAddWorker} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Full Name</label>
                  <input 
                    type="text" 
                    value={newWorkerName}
                    onChange={e => setNewWorkerName(e.target.value)}
                    className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent"
                    placeholder="e.g., Ramesh Kumar"
                    required
                    autoFocus
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Category</label>
                  <select 
                    value={newWorkerCategory}
                    onChange={e => setNewWorkerCategory(e.target.value as any)}
                    className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent appearance-none cursor-pointer"
                  >
                    <option value="Unskilled" className="bg-surface text-white">Unskilled</option>
                    <option value="Skilled" className="bg-surface text-white">Skilled</option>
                    <option value="Operator" className="bg-surface text-white">Operator</option>
                    <option value="Supervisor" className="bg-surface text-white">Supervisor</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-accent hover:bg-accent/80 text-black font-bold py-3 rounded mt-2 transition-colors">
                  Add to Roster
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-3 gap-6 mb-8 relative z-10">
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-2">
            <Users size={18} className="text-blue-400" />
            <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Total Workforce</div>
          </div>
          <div className="text-3xl font-bold text-white">{totalWorkers}</div>
        </div>
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-2">
            <UserCheck size={18} className="text-accent" />
            <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Active Today</div>
          </div>
          <div className="text-3xl font-bold text-white">{activeWorkers}</div>
        </div>
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-2">
            <UserX size={18} className="text-red-400" />
            <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Absent</div>
          </div>
          <div className="text-3xl font-bold text-white">{absentWorkers}</div>
        </div>
      </div>

      {/* Roster Table */}
      <div className="bg-surface/20 border border-white/5 rounded-xl overflow-hidden relative z-10 flex-1 flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-surface/40">
          <h2 className="text-lg font-semibold text-white tracking-wide">Site Roster</h2>
          <div className="flex items-center gap-2 bg-surface border border-white/10 rounded-md p-1">
            {categories.map(c => (
              <button 
                key={c}
                onClick={() => setSelectedCategory(c as any)}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${selectedCategory === c ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto flex-1 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLabors.map(labor => (
              <div key={labor.id} className="bg-surface/40 border border-white/5 rounded-lg p-5 hover:border-white/20 transition-all flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 shrink-0">
                  <UserCog size={20} className="text-gray-400" />
                </div>
                <div className="flex-1 w-full">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-white font-medium">{labor.name}</h3>
                    <div className={`w-2 h-2 rounded-full ${labor.status === 'Active' ? 'bg-accent shadow-[0_0_8px_rgba(0,255,135,0.6)]' : 'bg-red-500'}`} />
                  </div>
                  <div className="text-sm text-gray-400 mb-3">{labor.trade}</div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded border ${getCategoryColor(labor.category)}`}>
                      {labor.category}
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded border border-white/10 text-gray-400 bg-white/5">
                      {labor.shift} SHIFT
                    </span>
                  </div>
                  
                  {/* Financials section */}
                  <div className="bg-black/30 rounded p-3 mb-4 w-full">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">Wage (Per Day):</span>
                      <span className="text-gray-300">₹{labor.dailyWage}</span>
                    </div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">Days Worked:</span>
                      <span className="text-gray-300">{labor.daysWorked}</span>
                    </div>
                    <div className="flex justify-between text-xs mb-1 font-semibold">
                      <span className="text-gray-400">Total Earned:</span>
                      <span className="text-white">₹{(labor.dailyWage * labor.daysWorked).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold mt-2 pt-2 border-t border-white/5">
                      <span className="text-gray-400">Balance Due:</span>
                      <span className={(labor.dailyWage * labor.daysWorked) - labor.totalPaid > 0 ? "text-orange-400" : "text-accent"}>
                        ₹{((labor.dailyWage * labor.daysWorked) - labor.totalPaid).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  
                  {currentUser?.role === 'Admin' && (
                    <div className="flex gap-2 w-full">
                      <input 
                        type="number" 
                        placeholder="Amount (₹)" 
                        value={paymentAmounts[labor.id] || ''}
                        onChange={(e) => setPaymentAmounts({...paymentAmounts, [labor.id]: e.target.value})}
                        className="w-full bg-surface/50 border border-white/10 rounded px-2 py-1.5 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-accent"
                      />
                      <button 
                        onClick={() => handlePayment(labor.id)}
                        className="bg-accent/10 hover:bg-accent/20 border border-accent/30 text-accent text-xs font-semibold px-3 py-1.5 rounded transition-colors whitespace-nowrap"
                      >
                        Pay
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
