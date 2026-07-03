"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { ShieldCheck, ShieldAlert, Activity, HeartPulse, HardHat, Plus } from 'lucide-react';

export default function SafetyModule() {
  const { safetyIncidents, safetyInspections, addSafetyInspection, addNotification } = useAppContext();
  const { currentUser } = useAuth();

  const [newZone, setNewZone] = useState('');
  const [newStatus, setNewStatus] = useState<'Passed' | 'Failed'>('Passed');
  const [newNotes, setNewNotes] = useState('');

  const handleLogInspection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newZone) return;
    
    addSafetyInspection({
      date: new Date().toISOString().split('T')[0],
      inspector: currentUser?.name || 'Unknown',
      zone: newZone,
      status: newStatus,
      notes: newNotes
    });
    
    if (newStatus === 'Failed') {
      addNotification(`Safety Inspection Failed at ${newZone}!`, 'alert');
    }
    
    setNewZone('');
    setNewNotes('');
    setNewStatus('Passed');
  };

  const totalIncidents = safetyIncidents.length;
  const highSeverity = safetyIncidents.filter(i => i.severity === 'High').length;
  const openIncidents = safetyIncidents.filter(i => i.status !== 'Closed').length;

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
      case 'Investigating': return 'text-orange-400 bg-orange-400/10';
      case 'Closed': return 'text-accent bg-accent/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full bg-[#0a0a0a] flex flex-col p-8 overflow-y-auto relative z-10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-green-900/5 via-[#0a0a0a] to-[#0a0a0a] pointer-events-none"></div>
      
      {/* Header */}
      <div className="flex justify-between items-end mb-8 relative z-10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-[0.1em] uppercase">Health & Safety</h1>
          <p className="text-gray-400 mt-2 text-sm">Monitor compliance, track incidents, and ensure a zero-harm environment.</p>
        </div>
      </div>

      {/* Safety Scoreboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 relative z-10">
        <div className="md:col-span-2 bg-gradient-to-br from-accent/20 to-surface/30 border border-accent/20 p-6 rounded-xl backdrop-blur-sm relative overflow-hidden flex flex-col justify-center">
          <div className="absolute right-[-20px] top-[-20px] opacity-10">
            <HeartPulse size={160} />
          </div>
          <div className="text-sm text-accent uppercase tracking-widest font-semibold mb-2 flex items-center gap-2">
            <ShieldCheck size={16} /> Days Without Incident
          </div>
          <div className="text-6xl font-black text-white font-mono tracking-tighter">142</div>
          <div className="text-xs text-gray-400 mt-2">Last incident reported on Feb 3, 2026</div>
        </div>

        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm flex flex-col justify-center">
          <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Total Incidents (YTD)</div>
          <div className="text-4xl font-bold text-white">{totalIncidents}</div>
        </div>

        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm flex flex-col justify-center">
          <div className="text-xs text-red-400 uppercase tracking-widest font-semibold mb-2 flex items-center gap-2">
            <ShieldAlert size={14} /> Open / Investigating
          </div>
          <div className="text-4xl font-bold text-red-400">{openIncidents}</div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col lg:flex-row gap-8 relative z-10 flex-1">
        
        {/* Compliance Checklist (Left Panel) */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6">
          <div className="bg-surface/20 border border-white/5 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white tracking-wide mb-6 flex items-center gap-2">
              <HardHat size={18} className="text-accent" />
              Daily Compliance
            </h2>
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
              {safetyInspections.map(insp => (
                <div key={insp.id} className={`flex flex-col p-3 rounded-lg border ${insp.status === 'Passed' ? 'bg-white/5 border-white/10' : 'bg-red-400/5 border-red-400/20'}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300 font-medium">{insp.zone}</span>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded ${insp.status === 'Passed' ? 'text-accent bg-accent/10' : 'text-red-400 bg-red-400/10'}`}>
                      {insp.status}
                    </span>
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-gray-500">
                    <span>{insp.inspector}</span>
                    <span>{insp.date}</span>
                  </div>
                  {insp.notes && <div className="mt-2 text-xs text-gray-400 bg-black/20 p-2 rounded">{insp.notes}</div>}
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-white/5">
              <h3 className="text-sm font-semibold text-white mb-4">Log New Inspection</h3>
              <form onSubmit={handleLogInspection} className="flex flex-col gap-3">
                <input 
                  type="text" 
                  placeholder="Zone / Equipment (e.g. Scaffolding L4)" 
                  value={newZone}
                  onChange={(e) => setNewZone(e.target.value)}
                  className="w-full bg-black/20 border border-white/10 rounded px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent"
                  required
                />
                <select 
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as 'Passed' | 'Failed')}
                  className="w-full bg-black/20 border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-accent"
                >
                  <option value="Passed">Passed</option>
                  <option value="Failed">Failed</option>
                </select>
                <input 
                  type="text" 
                  placeholder="Optional Notes" 
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full bg-black/20 border border-white/10 rounded px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent"
                />
                <button type="submit" className="w-full bg-accent hover:bg-accent/80 text-black font-bold py-2 rounded text-sm transition-colors mt-2">
                  Submit Inspection
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Incident Log (Right Panel) */}
        <div className="w-full lg:w-2/3 bg-surface/20 border border-white/5 rounded-xl overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-white/5 bg-surface/40">
            <h2 className="text-lg font-semibold text-white tracking-wide flex items-center gap-2">
              <Activity size={18} className="text-gray-400" />
              Incident Log
            </h2>
          </div>

          <div className="overflow-y-auto flex-1 p-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs text-gray-500 uppercase tracking-widest border-b border-white/5">
                  <th className="pb-4 font-semibold">Date</th>
                  <th className="pb-4 font-semibold">Type</th>
                  <th className="pb-4 font-semibold">Severity</th>
                  <th className="pb-4 font-semibold">Description</th>
                  <th className="pb-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {safetyIncidents.map((incident) => (
                  <tr key={incident.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 text-sm font-medium text-gray-400 whitespace-nowrap">{incident.date}</td>
                    <td className="py-4 text-sm text-gray-200">{incident.type}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold border ${getSeverityColor(incident.severity)}`}>
                        {incident.severity}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-gray-400">{incident.description}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${getStatusColor(incident.status)}`}>
                        {incident.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
