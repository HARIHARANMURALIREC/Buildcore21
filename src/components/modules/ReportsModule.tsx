import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle2, TrendingDown, Image as ImageIcon, Check, X, Download } from 'lucide-react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

export default function ReportsModule() {
  const { phases, safetyIncidents, labors, dailyReports, setDailyReports } = useAppContext();
  const [isManagerView, setIsManagerView] = useState(false);
  const [photoUploaded, setPhotoUploaded] = useState(false);

  // Aggregate Data
  const totalBudget = phases.reduce((acc, phase) => {
    const phaseTotal = phase.financials.boqItems.reduce((pAcc: number, item: any) => pAcc + parseFloat(item.amount.replace(/,/g, '')), 0);
    return acc + phaseTotal;
  }, 0);

  const totalTasks = phases.reduce((acc, phase) => acc + phase.tasks.length, 0);
  const completedTasks = phases.reduce((acc, phase) => acc + phase.tasks.filter((t: any) => t.status === 'Done').length, 0);
  const progressPercent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const highSeverityIncidents = safetyIncidents.filter(i => i.severity === 'High').length;
  const activeWorkers = labors.filter(l => l.status === 'Active').length;

  const handleApprove = (id: number) => {
    setDailyReports(reports => reports.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
  };

  const handleReject = (id: number) => {
    setDailyReports(reports => reports.map(r => r.id === id ? { ...r, status: 'Rejected' } : r));
  };

  const displayedReports = isManagerView ? dailyReports.filter(r => r.status === 'Pending Approval') : dailyReports;

  const exportPDF = async () => {
    // html2canvas fails with modern Tailwind v4 oklab color-mix functions.
    // The most robust way to generate a PDF in modern browsers is the native print dialog.
    window.print();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full bg-[#0a0a0a] flex flex-col p-8 overflow-y-auto relative z-10"
      id="pdf-report-container"
    >
      <div data-html2canvas-ignore="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/5 via-[#0a0a0a] to-[#0a0a0a] pointer-events-none"></div>
      
      {/* Header */}
      <div className="flex justify-between items-end mb-8 relative z-10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-[0.1em] uppercase flex items-center gap-3">
            <BarChart3 className="text-accent" /> Analytics & Reports
          </h1>
          <p className="text-gray-400 mt-2 text-sm">High-level executive overview of project health, finances, and safety.</p>
        </div>
        
        <button 
          id="pdf-export-button"
          onClick={exportPDF}
          className="flex items-center gap-2 bg-accent/10 hover:bg-accent/20 border border-accent/30 text-accent px-4 py-2 rounded font-semibold text-sm transition-colors"
        >
          <Download size={16} /> Export PDF
        </button>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 relative z-10">
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Total Project Cost</div>
          <div className="text-3xl font-bold text-white mb-2">₹ {(totalBudget / 100000).toFixed(2)} L</div>
          <div className="flex items-center gap-1 text-xs text-accent"><TrendingUp size={12} /> Within Budget</div>
        </div>
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Overall Progress</div>
          <div className="text-3xl font-bold text-white mb-2">{progressPercent}%</div>
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-accent" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Active Workforce</div>
          <div className="text-3xl font-bold text-white mb-2">{activeWorkers}</div>
          <div className="flex items-center gap-1 text-xs text-accent"><TrendingUp size={12} /> Optimal Capacity</div>
        </div>
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Critical Safety Risks</div>
          <div className="text-3xl font-bold text-white mb-2">{highSeverityIncidents}</div>
          {highSeverityIncidents > 0 ? (
            <div className="flex items-center gap-1 text-xs text-red-400"><TrendingDown size={12} /> Action Required</div>
          ) : (
            <div className="flex items-center gap-1 text-xs text-accent"><CheckCircle2 size={12} /> Safe Zone</div>
          )}
        </div>
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        
        {/* Cost by Phase Chart (Simulated) */}
        <div className="bg-surface/20 border border-white/5 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white tracking-wide mb-6">Financial Burn by Phase</h2>
          <div className="h-64 flex items-end justify-between gap-2 border-b border-l border-white/10 p-4 pt-0">
            {phases.map((phase) => {
              const phaseCost = phase.financials.boqItems.reduce((pAcc: number, item: any) => pAcc + parseFloat(item.amount.replace(/,/g, '')), 0);
              const heightPct = totalBudget === 0 ? 0 : Math.max(10, (phaseCost / (totalBudget * 0.5)) * 100);
              
              return (
                <div key={phase.id} className="flex flex-col items-center flex-1 group">
                  <div 
                    className="w-full bg-accent/20 hover:bg-accent/40 border border-accent/40 rounded-t-sm transition-all relative flex items-end justify-center"
                    style={{ height: `${heightPct}%` }}
                  >
                    <span className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-black text-white text-xs px-2 py-1 rounded pointer-events-none transition-opacity whitespace-nowrap z-20">
                      ₹ {(phaseCost / 100000).toFixed(1)} L
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-500 mt-3 rotate-45 origin-left truncate w-20">{phase.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Task Completion by Phase (Simulated) */}
        <div className="bg-surface/20 border border-white/5 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white tracking-wide mb-6">Task Velocity</h2>
          <div className="space-y-6">
            {phases.slice(0, 5).map((phase) => {
              const pTotal = phase.tasks.length;
              const pDone = phase.tasks.filter((t: any) => t.status === 'Done').length;
              const pPct = pTotal === 0 ? 0 : Math.round((pDone / pTotal) * 100);

              return (
                <div key={phase.id}>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-medium text-gray-300">{phase.label}</span>
                    <span className="text-sm font-bold text-white">{pPct}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${pPct}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-blue-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Daily Supervisor Report Section */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10 flex-1">
        
        {/* Submission Form */}
        <div className="bg-surface/20 border border-white/5 rounded-xl p-6 flex flex-col">
          <h2 className="text-lg font-semibold text-white tracking-wide mb-2">Submit Daily Log</h2>
          <p className="text-sm text-gray-400 mb-6">Record today's site activities, delays, and critical updates.</p>
          
          <form 
            className="flex-1 flex flex-col"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.target as HTMLFormElement;
              const text = (form.elements.namedItem('activities') as HTMLTextAreaElement).value;
              if (text.trim()) {
                const newReport = {
                  id: Date.now(),
                  date: new Date().toISOString().split('T')[0],
                  supervisor: 'Arjun Prakash', // current user
                  activities: text,
                  status: 'Pending Approval' as const,
                  photoUrl: photoUploaded ? 'true' : undefined
                };
                setDailyReports([newReport, ...dailyReports]);
                form.reset();
                setPhotoUploaded(false);
              }
            }}
          >
            <textarea 
              name="activities"
              className="w-full bg-surface/50 border border-white/10 rounded-md p-4 text-sm text-white focus:outline-none focus:border-accent flex-1 mb-4 resize-none"
              placeholder="e.g. Completed concrete pouring for Phase 2. Minor rain delay of 1 hour."
              required
            ></textarea>
            
            <div className="flex gap-4 mb-4">
              <button 
                type="button"
                onClick={() => setPhotoUploaded(true)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-md border border-dashed transition-colors text-sm font-semibold ${photoUploaded ? 'border-accent text-accent bg-accent/10' : 'border-gray-500 text-gray-400 hover:border-white hover:text-white'}`}
              >
                <ImageIcon size={16} />
                {photoUploaded ? 'Photo Attached' : 'Attach Photo'}
              </button>
            </div>

            <button 
              type="submit"
              className="w-full bg-accent text-black font-bold py-3 rounded-md hover:bg-accent/90 transition-colors shadow-[0_0_15px_rgba(0,255,135,0.2)]"
            >
              Submit for Approval
            </button>
          </form>
        </div>

        {/* Log History / Approvals */}
        <div className="bg-surface/20 border border-white/5 rounded-xl flex flex-col overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-white/5 bg-surface/40">
            <h2 className="text-lg font-semibold text-white tracking-wide">Historical Logs</h2>
            <div className="flex items-center bg-surface border border-white/10 rounded-md p-1">
              <button 
                onClick={() => setIsManagerView(false)}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${!isManagerView ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
              >
                All Logs
              </button>
              <button 
                onClick={() => setIsManagerView(true)}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${isManagerView ? 'bg-white/10 text-white flex items-center gap-1' : 'text-gray-500 hover:text-gray-300 flex items-center gap-1'}`}
              >
                Manager View
                {dailyReports.filter(r => r.status === 'Pending Approval').length > 0 && (
                  <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </button>
            </div>
          </div>
          <div className="overflow-y-auto flex-1 p-6 space-y-4">
            {displayedReports.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-8">No logs found.</p>
            ) : displayedReports.map(report => (
              <div key={report.id} className="bg-white/5 border border-white/10 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-xs text-gray-500 font-mono block mb-1">{report.date}</span>
                    <span className="text-sm font-semibold text-white">{report.supervisor}</span>
                  </div>
                  <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded border ${
                    report.status === 'Approved' ? 'text-accent border-accent/20 bg-accent/10' :
                    report.status === 'Pending Approval' ? 'text-yellow-400 border-yellow-400/20 bg-yellow-400/10' :
                    'text-red-400 border-red-400/20 bg-red-400/10'
                  }`}>
                    {report.status}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mt-2 mb-3">{report.activities}</p>
                
                {report.photoUrl && (
                  <div className="w-24 h-16 bg-gray-800 rounded border border-white/10 flex items-center justify-center text-xs text-gray-500 mb-3">
                    [Photo]
                  </div>
                )}

                {isManagerView && report.status === 'Pending Approval' && (
                  <div className="flex gap-2 mt-4 pt-4 border-t border-white/10">
                    <button 
                      onClick={() => handleApprove(report.id)}
                      className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-accent/10 hover:bg-accent/20 text-accent border border-accent/20 rounded text-xs font-semibold transition-colors"
                    >
                      <Check size={14} /> Approve
                    </button>
                    <button 
                      onClick={() => handleReject(report.id)}
                      className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded text-xs font-semibold transition-colors"
                    >
                      <X size={14} /> Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

    </motion.div>
  );
}
