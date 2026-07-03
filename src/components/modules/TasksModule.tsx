"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext, TaskStatus } from '@/context/AppContext';
import { CheckCircle2, Clock, AlertCircle, PlayCircle, MoreHorizontal, Calendar, LayoutGrid, List, TrendingUp, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const COLUMNS: { id: TaskStatus; label: string; icon: any; color: string }[] = [
  { id: 'To Do', label: 'To Do', icon: Clock, color: 'text-gray-400' },
  { id: 'In Progress', label: 'In Progress', icon: PlayCircle, color: 'text-blue-400' },
  { id: 'Review', label: 'Review', icon: AlertCircle, color: 'text-orange-400' },
  { id: 'Done', label: 'Done', icon: CheckCircle2, color: 'text-accent' },
];

export default function TasksModule() {
  const { phases, setPhases, updateTaskStatus, addNotification } = useAppContext();
  const [draggedTaskId, setDraggedTaskId] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'board' | 'schedule'>('board');
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskPhase, setNewTaskPhase] = useState<number>(phases[0]?.id || 1);
  
  // Flatten all tasks
  const allTasks = phases.flatMap(p => 
    p.tasks.map(t => ({ ...t, phaseLabel: p.label, phaseId: p.id }))
  );

  const calculateDuration = (start?: string, end?: string) => {
    if (!start) return '-';
    const d1 = new Date(start);
    const d2 = end ? new Date(end) : new Date(); // Use actual end date or today's date if not finished
    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    return `${diffDays} days`;
  };

  const completedTasks = allTasks.filter(t => t.status === 'Done' && t.actualEndDate);
  const dateMap: { [key: string]: number } = {};
  completedTasks.forEach(t => {
    dateMap[t.actualEndDate!] = (dateMap[t.actualEndDate!] || 0) + 1;
  });
  
  let cumulative = 0;
  const chartData = Object.keys(dateMap).sort().map(date => {
    cumulative += dateMap[date];
    return {
      date: date.slice(5),
      completed: cumulative
    };
  });

  const handleDragStart = (e: React.DragEvent, taskId: number) => {
    e.dataTransfer.setData('taskId', taskId.toString());
    setDraggedTaskId(taskId);
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Necessary to allow dropping
  };

  const handleDrop = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    const taskId = parseInt(e.dataTransfer.getData('taskId'));
    if (!isNaN(taskId)) {
      updateTaskStatus(taskId, status);
    }
    setDraggedTaskId(null);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText) return;
    
    setPhases(prev => prev.map(p => {
      if (p.id === newTaskPhase) {
        return {
          ...p,
          tasks: [
            ...p.tasks,
            {
              id: Date.now(),
              text: newTaskText,
              status: 'To Do',
              progress: 0
            }
          ]
        };
      }
      return p;
    }));
    
    addNotification('New task created successfully', 'success');
    setNewTaskText('');
    setShowNewTaskModal(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full bg-[#0a0a0a] flex flex-col p-8 overflow-hidden z-10 relative"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/5 via-[#0a0a0a] to-[#0a0a0a] pointer-events-none"></div>
      
      <div className="flex justify-between items-end mb-8 relative z-10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-[0.1em] uppercase">Site Tasks</h1>
          <p className="text-gray-400 mt-2 text-sm">Manage cross-phase operations and workflow.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center bg-surface border border-white/10 rounded-md p-1">
            <button 
              onClick={() => setViewMode('board')}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors flex items-center gap-1 ${viewMode === 'board' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <LayoutGrid size={14} /> Board
            </button>
            <button 
              onClick={() => setViewMode('schedule')}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors flex items-center gap-1 ${viewMode === 'schedule' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <List size={14} /> Schedule
            </button>
          </div>
          <button 
            onClick={() => setShowNewTaskModal(true)}
            className="bg-accent text-black px-5 py-2.5 rounded-md font-semibold text-sm hover:bg-accent/90 transition-colors shadow-[0_0_15px_rgba(0,255,135,0.3)]"
          >
            + New Task
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showNewTaskModal && (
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
                onClick={() => setShowNewTaskModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <X size={20} />
              </button>
              <h2 className="text-xl font-bold text-white mb-6 tracking-wide">Create New Task</h2>
              <form onSubmit={handleCreateTask} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Task Description</label>
                  <input 
                    type="text" 
                    value={newTaskText}
                    onChange={e => setNewTaskText(e.target.value)}
                    className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent"
                    placeholder="e.g., Pour concrete for foundation"
                    required
                    autoFocus
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Project Phase</label>
                  <select 
                    value={newTaskPhase}
                    onChange={e => setNewTaskPhase(Number(e.target.value))}
                    className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent appearance-none cursor-pointer"
                  >
                    {phases.map(p => (
                      <option key={p.id} value={p.id} className="bg-surface text-white">{p.label}</option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="w-full bg-accent hover:bg-accent/80 text-black font-bold py-3 rounded mt-2 transition-colors">
                  Add Task
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full h-48 bg-surface/30 border border-white/5 rounded-xl mb-6 p-4 flex flex-col relative z-10 shrink-0">
        <h2 className="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
          <TrendingUp size={16} className="text-accent" /> Rate of Work (Cumulative Tasks Completed)
        </h2>
        <div className="flex-1 w-full -ml-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 20, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
              <XAxis dataKey="date" stroke="#ffffff50" tick={{ fill: '#ffffff50', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis stroke="#ffffff50" tick={{ fill: '#ffffff50', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '8px' }}
                itemStyle={{ color: '#00FF87', fontWeight: 'bold' }}
                labelStyle={{ color: '#888' }}
              />
              <Line type="monotone" dataKey="completed" name="Tasks Done" stroke="#00FF87" strokeWidth={3} dot={{ fill: '#00FF87', r: 4, strokeWidth: 0 }} activeDot={{ r: 6, fill: '#fff', stroke: '#00FF87' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {viewMode === 'board' ? (
        <div className="flex-1 flex gap-6 overflow-x-auto pb-4 relative z-10 scrollbar-hide">
          {COLUMNS.map(column => {
            const columnTasks = allTasks.filter(t => t.status === column.id);
            
            return (
              <div 
                key={column.id} 
                className="flex-1 min-w-[280px] max-w-[350px] flex flex-col bg-surface/20 border border-white/5 rounded-xl overflow-hidden"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, column.id)}
              >
                {/* Column Header */}
                <div className="p-4 border-b border-white/5 bg-surface/40 flex items-center justify-between backdrop-blur-sm">
                  <div className="flex items-center gap-2">
                    <column.icon size={16} className={column.color} />
                    <span className="font-semibold text-gray-200 tracking-wide text-sm">{column.label}</span>
                  </div>
                  <div className="bg-white/10 text-gray-300 text-xs px-2.5 py-0.5 rounded-full font-medium">
                    {columnTasks.length}
                  </div>
                </div>
                
                {/* Drop Zone */}
                <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-4 scrollbar-hide">
                  {columnTasks.map(task => (
                    <motion.div
                      layout
                      layoutId={`task-${task.id}`}
                      draggable
                      onDragStart={(e: any) => handleDragStart(e, task.id)}
                      onDragEnd={handleDragEnd}
                      key={task.id}
                      className={`bg-surface border rounded-xl p-4 cursor-grab active:cursor-grabbing hover:border-white/20 transition-all shadow-lg flex flex-col gap-3 ${
                        draggedTaskId === task.id ? 'opacity-50 border-accent/50' : 'border-white/10'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] font-bold text-accent uppercase tracking-widest bg-accent/10 px-2 py-1 rounded">{task.phaseLabel}</span>
                        <MoreHorizontal size={14} className="text-gray-500 hover:text-white cursor-pointer" />
                      </div>
                      <p className="text-sm text-gray-100 font-medium leading-snug">{task.text}</p>
                      
                      {task.targetDate && (
                        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 bg-white/5 w-fit px-2 py-1 rounded">
                          <Calendar size={12} className={task.status === 'Done' ? 'text-accent' : 'text-blue-400'} />
                          {task.startDate && `${task.startDate.slice(5)} to `}{task.targetDate.slice(5)}
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-1">
                        <div className="flex -space-x-2">
                           <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500/40 to-blue-600/20 border border-surface flex items-center justify-center text-[9px] text-blue-100 font-bold">AJ</div>
                           <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-500/40 to-orange-600/20 border border-surface flex items-center justify-center text-[9px] text-orange-100 font-bold">RK</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] font-semibold text-gray-400">{task.progress}%</span>
                          <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <motion.div 
                              layout
                              className={`h-full ${task.progress === 100 ? 'bg-accent' : 'bg-blue-400'}`} 
                              style={{ width: `${task.progress}%` }} 
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-surface/20 border border-white/5 rounded-xl overflow-hidden relative z-10 flex-1 flex flex-col">
          <div className="overflow-y-auto flex-1 p-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs text-gray-500 uppercase tracking-widest border-b border-white/5">
                  <th className="pb-4 font-semibold w-16">ID</th>
                  <th className="pb-4 font-semibold">Phase</th>
                  <th className="pb-4 font-semibold">Task</th>
                  <th className="pb-4 font-semibold">Start Date</th>
                  <th className="pb-4 font-semibold">Target Date</th>
                  <th className="pb-4 font-semibold">End Date</th>
                  <th className="pb-4 font-semibold">Duration (Consumed)</th>
                  <th className="pb-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {allTasks.map((task) => (
                  <tr key={task.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 text-sm font-medium text-gray-500">#{task.id}</td>
                    <td className="py-4 text-sm font-semibold text-accent">{task.phaseLabel}</td>
                    <td className="py-4 text-sm text-gray-200">{task.text}</td>
                    <td className="py-4 text-sm text-gray-400">{task.startDate || '-'}</td>
                    <td className="py-4 text-sm text-blue-400">{task.targetDate || '-'}</td>
                    <td className="py-4 text-sm text-gray-400">{task.actualEndDate || (task.status === 'Done' ? task.targetDate : '-')}</td>
                    <td className="py-4 text-sm font-medium text-gray-300 bg-white/[0.02] px-4 rounded w-40">{calculateDuration(task.startDate, task.actualEndDate)}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold border ${task.status === 'Done' ? 'text-accent border-accent/20 bg-accent/10' : task.status === 'In Progress' ? 'text-blue-400 border-blue-400/20 bg-blue-400/10' : 'text-gray-400 border-gray-400/20 bg-gray-400/10'}`}>
                        {task.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </motion.div>
  );
}
