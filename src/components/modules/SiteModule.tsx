"use client";

import { motion } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { CloudRain, Wind, Thermometer, MapPin, Navigation, Compass, Truck, Users, FileText, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

export default function SiteModule() {
  const { equipment, labors, dailyReports, setDailyReports, sites, activeSiteId, addNotification, completeTaskFromReport, updateInventoryItem } = useAppContext();
  const { currentUser } = useAuth();
  
  const activeSite = sites.find(s => s.id === activeSiteId) || sites[0];

  const activeEquipment = equipment.filter(e => e.status === 'Active').length;
  const idleEquipment = equipment.filter(e => e.status === 'Idle').length;
  const maintenanceEquipment = equipment.filter(e => e.status === 'Maintenance').length;
  const totalEquipment = equipment.length;

  const activeLabors = labors.filter(l => l.status === 'Active').length;
  const totalLabors = labors.length;

  const handleApproveReport = (reportId: number) => {
    const report = dailyReports.find(r => r.id === reportId);
    if (!report) return;

    if (report.taskId) {
      completeTaskFromReport(report.taskId);
    }
    if (report.inventoryUsage) {
      updateInventoryItem(report.inventoryUsage.itemId, -report.inventoryUsage.qty);
    }

    setDailyReports(prev => prev.map(r => r.id === reportId ? { ...r, status: 'Approved' } : r));
    addNotification('Daily Report has been approved', 'success');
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
          <h1 className="text-3xl font-bold text-white tracking-[0.1em] uppercase">Site Operations</h1>
          <p className="text-gray-400 mt-2 text-sm">Command center for physical site logistics, equipment, manpower, and daily logs.</p>
        </div>
      </div>

      {/* Top Grid: Weather, Equipment, Manpower */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6 relative z-10">
        
        {/* Weather Widget */}
        <div className="col-span-1 lg:col-span-2 bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
            <Compass size={120} />
          </div>
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-white tracking-wide mb-1 flex items-center gap-2">
              <MapPin size={18} className="text-accent" />
              {activeSite.name}
            </h2>
            <p className="text-sm text-gray-500 font-mono uppercase">{activeSite.location} • LIVE CONDITIONS</p>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/5 border border-white/10 p-4 rounded-lg">
              <Thermometer size={24} className="text-orange-400 mb-2" />
              <div className="text-2xl font-bold text-white mb-1">28°C</div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">Temperature</div>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-lg">
              <Wind size={24} className="text-blue-400 mb-2" />
              <div className="text-2xl font-bold text-white mb-1">14 km/h</div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">Wind Speed</div>
              <div className="text-[10px] text-accent mt-1 flex items-center gap-1"><Navigation size={10} className="rotate-45" /> Safe for Cranes</div>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-lg">
              <CloudRain size={24} className="text-cyan-400 mb-2" />
              <div className="text-2xl font-bold text-white mb-1">12%</div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">Precipitation</div>
            </div>
          </div>
        </div>

        {/* Equipment Summary */}
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <h2 className="text-lg font-semibold text-white tracking-wide mb-6 flex items-center gap-2">
            <Truck size={18} className="text-accent" />
            Equipment Status
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm text-gray-400">Total Assets</span>
                <span className="text-xl font-bold text-white">{totalEquipment}</span>
              </div>
              <div className="flex w-full h-2 rounded-full overflow-hidden bg-white/10">
                <div className="h-full bg-accent" style={{ width: `${(activeEquipment/totalEquipment)*100}%` }}></div>
                <div className="h-full bg-yellow-400" style={{ width: `${(idleEquipment/totalEquipment)*100}%` }}></div>
                <div className="h-full bg-red-400" style={{ width: `${(maintenanceEquipment/totalEquipment)*100}%` }}></div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="bg-accent/10 border border-accent/20 p-2 rounded text-center">
                <div className="text-accent font-bold text-lg">{activeEquipment}</div>
                <div className="text-[10px] text-gray-400 uppercase tracking-wider">Active</div>
              </div>
              <div className="bg-yellow-400/10 border border-yellow-400/20 p-2 rounded text-center">
                <div className="text-yellow-400 font-bold text-lg">{idleEquipment}</div>
                <div className="text-[10px] text-gray-400 uppercase tracking-wider">Idle</div>
              </div>
              <div className="bg-red-400/10 border border-red-400/20 p-2 rounded text-center">
                <div className="text-red-400 font-bold text-lg">{maintenanceEquipment}</div>
                <div className="text-[10px] text-gray-400 uppercase tracking-wider">Maint.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Manpower Summary */}
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <h2 className="text-lg font-semibold text-white tracking-wide mb-6 flex items-center gap-2">
            <Users size={18} className="text-accent" />
            Site Manpower
          </h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm text-gray-400">Workers Today</span>
                <span className="text-xl font-bold text-white">{activeLabors} <span className="text-sm text-gray-500 font-normal">/ {totalLabors}</span></span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-blue-400" style={{ width: `${(activeLabors/totalLabors)*100}%` }}></div>
              </div>
            </div>
            <div className="pt-2">
               <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-3">Shift Breakdown</div>
               <div className="flex items-center justify-between bg-white/5 p-3 rounded border border-white/5">
                 <span className="text-sm text-gray-300">Day Shift</span>
                 <span className="text-sm font-semibold text-white">{labors.filter(l => l.shift === 'Day' && l.status === 'Active').length} Active</span>
               </div>
               <div className="flex items-center justify-between bg-white/5 p-3 rounded border border-white/5 mt-2">
                 <span className="text-sm text-gray-300">Night Shift</span>
                 <span className="text-sm font-semibold text-white">{labors.filter(l => l.shift === 'Night' && l.status === 'Active').length} Active</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Equipment Table & Daily Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 relative z-10 overflow-hidden">
        
        {/* Equipment List Table */}
        <div className="col-span-1 lg:col-span-2 bg-surface/20 border border-white/5 rounded-xl overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-white/5 bg-surface/40">
            <h2 className="text-lg font-semibold text-white tracking-wide">Heavy Machinery Logistics</h2>
          </div>
          <div className="overflow-y-auto flex-1 p-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs text-gray-500 uppercase tracking-widest border-b border-white/5">
                  <th className="pb-4 font-semibold w-16">ID</th>
                  <th className="pb-4 font-semibold">Asset Name</th>
                  <th className="pb-4 font-semibold">Type</th>
                  <th className="pb-4 font-semibold">Status</th>
                  <th className="pb-4 font-semibold">Location</th>
                  <th className="pb-4 font-semibold">Operator</th>
                </tr>
              </thead>
              <tbody>
                {equipment.map((eq) => (
                  <tr key={eq.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 text-sm font-medium text-gray-500">EQ-{eq.id.toString().padStart(3, '0')}</td>
                    <td className="py-4 text-sm font-medium text-gray-200">{eq.name}</td>
                    <td className="py-4 text-sm text-gray-400">{eq.type}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold border ${
                        eq.status === 'Active' ? 'text-accent border-accent/20 bg-accent/10' :
                        eq.status === 'Maintenance' ? 'text-red-400 border-red-400/20 bg-red-400/10' :
                        'text-yellow-400 border-yellow-400/20 bg-yellow-400/10'
                      }`}>
                        {eq.status}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-gray-400">{eq.location}</td>
                    <td className="py-4 text-sm text-gray-500">{eq.operator}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Daily Logs Feed */}
        <div className="bg-surface/20 border border-white/5 rounded-xl overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-white/5 bg-surface/40">
            <h2 className="text-lg font-semibold text-white tracking-wide flex items-center gap-2">
              <FileText size={18} className="text-accent" />
              Recent Daily Logs
            </h2>
          </div>
          <div className="overflow-y-auto flex-1 p-6 space-y-4">
            {dailyReports.map((report) => (
              <div key={report.id} className="bg-surface/40 border border-white/5 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold border border-blue-500/30">
                      {report.supervisor.substring(0,2).toUpperCase()}
                    </div>
                    <span className="text-sm font-semibold text-gray-200">{report.supervisor}</span>
                  </div>
                  <span className="text-xs text-gray-500">{report.date}</span>
                </div>
                <p className="text-sm text-gray-400 mb-3 leading-relaxed">{report.activities}</p>
                {report.photoUrl && report.photoUrl !== 'true' && (
                  <div className="mb-3 rounded-lg overflow-hidden border border-white/10">
                    <img src={report.photoUrl} alt="Report attachment" className="w-full h-32 object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" />
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className={`flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded ${
                    report.status === 'Approved' ? 'bg-accent/10 text-accent border border-accent/20' : 
                    report.status === 'Pending Approval' ? 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/20' : 
                    'bg-red-400/10 text-red-400 border border-red-400/20'
                  }`}>
                    {report.status === 'Approved' ? <CheckCircle size={10} /> : report.status === 'Pending Approval' ? <Clock size={10} /> : <AlertTriangle size={10} />}
                    {report.status}
                  </span>
                  
                  {currentUser?.role === 'Admin' && report.status === 'Pending Approval' && (
                    <button
                      onClick={() => handleApproveReport(report.id)}
                      className="text-[10px] bg-accent/20 hover:bg-accent/30 text-accent border border-accent/50 px-3 py-1 rounded font-bold uppercase tracking-wider transition-colors"
                    >
                      Approve
                    </button>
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
