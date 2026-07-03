"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext, QCItem } from '@/context/AppContext';
import { ShieldAlert, AlertTriangle, CheckCircle2, Plus, Filter, MoreHorizontal, ChevronDown, ChevronUp, Camera, CheckSquare, X } from 'lucide-react';

export default function QualityModule() {
  const { qcItems, setQcItems, addNotification } = useAppContext();
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  
  const [showDefectModal, setShowDefectModal] = useState(false);
  const [newDefectDesc, setNewDefectDesc] = useState('');
  const [newDefectSev, setNewDefectSev] = useState<'High' | 'Medium' | 'Low'>('Medium');

  const openSnags = qcItems.filter(s => s.status !== 'Resolved').length;
  const highSeverity = qcItems.filter(s => s.severity === 'High').length;
  const resolvedSnags = qcItems.filter(s => s.status === 'Resolved').length;

  const filteredItems = qcItems.filter(s => {
    if (filter === 'All') return true;
    if (filter === 'Open') return s.status === 'Open';
    if (filter === 'In Progress') return s.status === 'In Progress';
    if (filter === 'Resolved') return s.status === 'Resolved';
    return true;
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High': return 'text-red-400 bg-red-400/10 border-red-400/20';
      case 'Medium': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
      case 'Low': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'text-red-400 bg-red-400/10';
      case 'In Progress': return 'text-blue-400 bg-blue-400/10';
      case 'Resolved': return 'text-accent bg-accent/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const handleLogDefect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDefectDesc) return;
    
    const newQCItem: QCItem = {
      id: Date.now(),
      dateReported: new Date().toISOString().split('T')[0],
      location: 'Unspecified',
      description: newDefectDesc,
      severity: newDefectSev,
      status: 'Open',
      assignee: 'Unassigned',
      type: 'Defect',
    };
    
    setQcItems([newQCItem, ...qcItems]);
    addNotification('Defect logged successfully', 'alert');
    setShowDefectModal(false);
    setNewDefectDesc('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full bg-[#0a0a0a] flex flex-col p-8 overflow-y-auto relative z-10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-900/5 via-[#0a0a0a] to-[#0a0a0a] pointer-events-none"></div>
      
      {/* Header */}
      <div className="flex justify-between items-end mb-8 relative z-10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-[0.1em] uppercase">Quality Control</h1>
          <p className="text-gray-400 mt-2 text-sm">Track defects, snags, and quality assurance workflows.</p>
        </div>
        <button 
          onClick={() => setShowDefectModal(true)}
          className="bg-accent text-black px-5 py-2.5 rounded-md font-semibold text-sm hover:bg-accent/90 transition-colors shadow-[0_0_15px_rgba(0,255,135,0.3)] flex items-center gap-2"
        >
          <Plus size={16} /> Log Defect
        </button>
      </div>

      <AnimatePresence>
        {showDefectModal && (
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
                onClick={() => setShowDefectModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <X size={20} />
              </button>
              <h2 className="text-xl font-bold text-white mb-6 tracking-wide">Log New Defect</h2>
              <form onSubmit={handleLogDefect} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Defect Description</label>
                  <input 
                    type="text" 
                    value={newDefectDesc}
                    onChange={e => setNewDefectDesc(e.target.value)}
                    className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent"
                    placeholder="e.g., Crack in column C4"
                    required
                    autoFocus
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Severity</label>
                  <select 
                    value={newDefectSev}
                    onChange={e => setNewDefectSev(e.target.value as 'High' | 'Medium' | 'Low')}
                    className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent appearance-none cursor-pointer"
                  >
                    <option value="High" className="bg-surface text-white">High</option>
                    <option value="Medium" className="bg-surface text-white">Medium</option>
                    <option value="Low" className="bg-surface text-white">Low</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-accent hover:bg-accent/80 text-black font-bold py-3 rounded mt-2 transition-colors">
                  Log Defect
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-3 gap-6 mb-8 relative z-10">
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle size={18} className="text-red-400" />
            <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Open Snags</div>
          </div>
          <div className="text-3xl font-bold text-white">{openSnags}</div>
        </div>
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-2">
            <ShieldAlert size={18} className="text-orange-400" />
            <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold">High Severity</div>
          </div>
          <div className="text-3xl font-bold text-white">{highSeverity}</div>
        </div>
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle2 size={18} className="text-accent" />
            <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Resolved</div>
          </div>
          <div className="text-3xl font-bold text-white">{resolvedSnags}</div>
        </div>
      </div>

      {/* Punch List Table */}
      <div className="bg-surface/20 border border-white/5 rounded-xl overflow-hidden relative z-10 flex-1 flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-surface/40">
          <h2 className="text-lg font-semibold text-white tracking-wide">Punch List</h2>
          <div className="flex items-center gap-2 bg-surface border border-white/10 rounded-md p-1">
            {['All', 'Open', 'In Progress', 'Resolved'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${filter === f ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto flex-1 p-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs text-gray-500 uppercase tracking-widest border-b border-white/5">
                <th className="pb-4 font-semibold w-16">ID</th>
                <th className="pb-4 font-semibold w-24">Type</th>
                <th className="pb-4 font-semibold">Description</th>
                <th className="pb-4 font-semibold">Location</th>
                <th className="pb-4 font-semibold">Severity</th>
                <th className="pb-4 font-semibold">Status</th>
                <th className="pb-4 font-semibold">Assignee</th>
                <th className="pb-4 font-semibold">Date</th>
                <th className="pb-4 font-semibold w-12"></th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => (
                <React.Fragment key={item.id}>
                  <tr 
                    onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                    className={`border-b border-white/5 hover:bg-white/[0.04] transition-colors cursor-pointer ${expandedId === item.id ? 'bg-white/[0.02]' : ''}`}
                  >
                    <td className="py-4 text-sm font-medium text-gray-500">#{item.id}</td>
                    <td className="py-4">
                      <span className={`flex items-center gap-1 text-xs font-semibold ${item.type === 'Defect' ? 'text-red-400' : 'text-accent'}`}>
                        {item.type === 'Defect' ? <AlertTriangle size={12}/> : <CheckSquare size={12}/>}
                        {item.type}
                      </span>
                    </td>
                    <td className="py-4 text-sm font-medium text-gray-200">{item.description}</td>
                    <td className="py-4 text-sm text-gray-400">{item.location}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold border ${getSeverityColor(item.severity)}`}>
                        {item.severity}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-gray-400">{item.assignee}</td>
                    <td className="py-4 text-sm text-gray-500">{item.dateReported}</td>
                    <td className="py-4 text-gray-500">
                      {expandedId === item.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </td>
                  </tr>
                  
                  {expandedId === item.id && (
                    <tr className="bg-surface/40 border-b border-white/5">
                      <td colSpan={9} className="p-6">
                        <div className="flex gap-8">
                          <div className="flex-1 space-y-4">
                            <div>
                              <h4 className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-1">Detailed Description</h4>
                              <p className="text-sm text-gray-300">{item.description} - Full technical notes and inspection remarks go here. The inspector found issues during the routine walkthrough and logged this item.</p>
                            </div>
                            <div className="flex gap-6">
                              <div>
                                <h4 className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-1">Logged By</h4>
                                <p className="text-sm text-gray-300">{item.assignee}</p>
                              </div>
                              <div>
                                <h4 className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-1">Date</h4>
                                <p className="text-sm text-gray-300">{item.dateReported}</p>
                              </div>
                              <div>
                                <h4 className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-1">Resolution Status</h4>
                                <p className="text-sm text-gray-300">{item.status}</p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="w-[600px] flex gap-4">
                            {item.type === 'Defect' ? (
                              <>
                                <div className="flex-1">
                                  <h4 className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2 flex items-center gap-1"><Camera size={14}/> Before (Reported)</h4>
                                  <div className="w-full h-48 bg-surface rounded-lg border border-white/10 overflow-hidden">
                                    {item.beforePhotoUrl ? <img src={item.beforePhotoUrl} alt="Before" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs">No Photo</div>}
                                  </div>
                                </div>
                                <div className="flex-1">
                                  <h4 className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2 flex items-center gap-1"><Camera size={14}/> After (Resolved)</h4>
                                  <div className="w-full h-48 bg-surface rounded-lg border border-white/10 overflow-hidden relative">
                                    {item.status === 'Resolved' && item.afterPhotoUrl ? (
                                      <img src={item.afterPhotoUrl} alt="After" className="w-full h-full object-cover" />
                                    ) : (
                                      <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-600 bg-surface/50 backdrop-blur-sm">
                                        <Camera size={24} className="mb-2 opacity-50"/>
                                        <span className="text-xs font-semibold">Pending Fix</span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </>
                            ) : (
                              <div className="flex-1">
                                <h4 className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2 flex items-center gap-1"><Camera size={14}/> Inspection Photo</h4>
                                <div className="w-full h-48 bg-surface rounded-lg border border-white/10 overflow-hidden">
                                  {item.photoUrl ? <img src={item.photoUrl} alt="Approval" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs">No Photo</div>}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
