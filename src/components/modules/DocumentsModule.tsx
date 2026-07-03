"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { Folder, FileText, Download, FileType, UploadCloud, Search, X } from 'lucide-react';

export default function DocumentsModule() {
  const { documents, setDocuments, addNotification } = useAppContext();
  const [activeFolder, setActiveFolder] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newDocName, setNewDocName] = useState('');
  const [newDocCategory, setNewDocCategory] = useState<'Blueprints' | 'Permits' | 'RFIs' | 'Contracts'>('Blueprints');

  const folders = ['All', 'Blueprints', 'Permits', 'RFIs', 'Contracts'];

  const filteredDocs = documents.filter(doc => {
    const matchesFolder = activeFolder === 'All' || doc.category === activeFolder;
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  const getFileIconColor = (type: string) => {
    switch(type) {
      case 'pdf': return 'text-red-400';
      case 'dwg': return 'text-blue-400';
      case 'docx': return 'text-blue-600';
      default: return 'text-gray-400';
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
          <h1 className="text-3xl font-bold text-white tracking-[0.1em] uppercase">Document Control</h1>
          <p className="text-gray-400 mt-2 text-sm">Centralized repository for blueprints, permits, and contracts.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input 
              type="text" 
              placeholder="Search files..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-surface/50 border border-white/10 rounded-md py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-accent w-64"
            />
          </div>
          <button 
            onClick={() => setShowUploadModal(true)}
            className="bg-accent text-black px-5 py-2.5 rounded-md font-semibold text-sm hover:bg-accent/90 transition-colors shadow-[0_0_15px_rgba(0,255,135,0.3)] flex items-center gap-2"
          >
            <UploadCloud size={16} /> Upload File
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showUploadModal && (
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
                onClick={() => setShowUploadModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <X size={20} />
              </button>
              <h2 className="text-xl font-bold text-white mb-6 tracking-wide">Upload Document</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                if (newDocName && setDocuments) {
                  const newDoc = {
                    id: Date.now(),
                    name: newDocName,
                    category: newDocCategory,
                    size: '2.4 MB',
                    type: 'pdf' as const,
                    uploadDate: new Date().toISOString().split('T')[0],
                    uploadedBy: 'Current User'
                  };
                  setDocuments([newDoc, ...documents]);
                  addNotification(`Document ${newDocName} uploaded successfully`, 'success');
                  setShowUploadModal(false);
                  setNewDocName('');
                } else if (!setDocuments) {
                  addNotification('setDocuments not available in context', 'alert');
                }
              }} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Document Name</label>
                  <input 
                    type="text" 
                    value={newDocName}
                    onChange={e => setNewDocName(e.target.value)}
                    className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent"
                    placeholder="e.g., Foundation_Plan_v2.pdf"
                    required
                    autoFocus
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Category / Folder</label>
                  <select 
                    value={newDocCategory}
                    onChange={e => setNewDocCategory(e.target.value as any)}
                    className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent appearance-none cursor-pointer"
                  >
                    <option value="Blueprints" className="bg-surface text-white">Blueprints</option>
                    <option value="Permits" className="bg-surface text-white">Permits</option>
                    <option value="RFIs" className="bg-surface text-white">RFIs</option>
                    <option value="Contracts" className="bg-surface text-white">Contracts</option>
                  </select>
                </div>
                <div className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center mt-2 flex flex-col items-center justify-center cursor-pointer hover:border-accent/50 transition-colors">
                  <UploadCloud size={32} className="text-gray-500 mb-2" />
                  <div className="text-sm text-gray-400">Click or drag file to this area to upload</div>
                  <div className="text-xs text-gray-600 mt-1">Supports PDF, DWG, DOCX (Max 50MB)</div>
                </div>
                <button type="submit" className="w-full bg-accent hover:bg-accent/80 text-black font-bold py-3 rounded mt-2 transition-colors">
                  Complete Upload
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-8 relative z-10 flex-1 overflow-hidden">
        
        {/* Sidebar / Folders */}
        <div className="w-64 shrink-0 flex flex-col gap-2">
          <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-4 px-2">Folders</div>
          {folders.map(folder => (
            <button
              key={folder}
              onClick={() => setActiveFolder(folder)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeFolder === folder 
                  ? 'bg-accent/10 text-accent border border-accent/20' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Folder size={18} className={activeFolder === folder ? 'text-accent' : 'text-gray-500'} />
              {folder}
            </button>
          ))}
          
          <div className="mt-8 bg-surface/30 border border-white/5 p-4 rounded-xl backdrop-blur-sm">
            <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Storage Usage</div>
            <div className="text-xl font-bold text-white mb-2">45.2 GB <span className="text-xs text-gray-500 font-normal">/ 100 GB</span></div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-accent" style={{ width: '45%' }}></div>
            </div>
          </div>
        </div>

        {/* File List */}
        <div className="flex-1 bg-surface/20 border border-white/5 rounded-xl overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-white/5 bg-surface/40">
            <h2 className="text-lg font-semibold text-white tracking-wide">{activeFolder} Files</h2>
            <span className="text-sm text-gray-500">{filteredDocs.length} items</span>
          </div>

          <div className="overflow-y-auto flex-1 p-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs text-gray-500 uppercase tracking-widest border-b border-white/5">
                  <th className="pb-4 font-semibold pl-4">Name</th>
                  <th className="pb-4 font-semibold">Category</th>
                  <th className="pb-4 font-semibold">Size</th>
                  <th className="pb-4 font-semibold">Date Modified</th>
                  <th className="pb-4 font-semibold">Uploaded By</th>
                  <th className="pb-4 font-semibold"></th>
                </tr>
              </thead>
              <tbody>
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group cursor-pointer">
                    <td className="py-4 pl-4 flex items-center gap-3">
                      <FileType size={20} className={getFileIconColor(doc.type)} />
                      <span className="text-sm font-medium text-gray-200">{doc.name}</span>
                    </td>
                    <td className="py-4 text-sm text-gray-400">{doc.category}</td>
                    <td className="py-4 text-sm text-gray-500">{doc.size}</td>
                    <td className="py-4 text-sm text-gray-400">{doc.uploadDate}</td>
                    <td className="py-4 text-sm text-gray-500">{doc.uploadedBy}</td>
                    <td className="py-4 text-right pr-4">
                      <button className="text-gray-500 hover:text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                        <Download size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredDocs.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-gray-500">
                      <FileText size={48} className="mx-auto mb-4 opacity-20" />
                      <p>No documents found matching your criteria.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
