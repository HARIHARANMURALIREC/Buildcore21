"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileType2, Cpu, Cuboid, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

export default function BimUploadModule() {
  const { setIsModelGenerated } = useAppContext();
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'analyzing' | 'extruding'>('idle');
  const [progress, setProgress] = useState(0);

  const handleUpload = () => {
    setUploadState('uploading');
    setProgress(0);
    
    // Simulate upload
    const uploadInterval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(uploadInterval);
          setUploadState('analyzing');
          return 100;
        }
        return p + 5;
      });
    }, 100);
  };

  useEffect(() => {
    if (uploadState === 'analyzing') {
      setTimeout(() => {
        setUploadState('extruding');
      }, 3000);
    } else if (uploadState === 'extruding') {
      setTimeout(() => {
        setIsModelGenerated(true);
      }, 4000);
    }
  }, [uploadState, setIsModelGenerated]);

  return (
    <div className="w-full h-full bg-[#0a0a0a] flex items-center justify-center relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <AnimatePresence mode="wait">
        {uploadState === 'idle' && (
          <motion.div 
            key="idle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative z-10 w-full max-w-2xl bg-surface/40 backdrop-blur-md border border-white/10 rounded-2xl p-12 text-center shadow-2xl"
          >
            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-accent/20">
              <UploadCloud size={40} className="text-accent" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-4 tracking-wide">Generate Digital Twin</h1>
            <p className="text-gray-400 mb-10 max-w-lg mx-auto">
              Upload your 2D architectural floorplans (PDF, DWG, DXF). Our AI engine will automatically analyze the blueprints and extrude a fully interactive 3D BIM model.
            </p>

            <div 
              onClick={handleUpload}
              className="border-2 border-dashed border-white/20 rounded-xl p-10 cursor-pointer hover:border-accent/50 hover:bg-accent/5 transition-all group"
            >
              <FileType2 size={32} className="text-gray-500 mx-auto mb-3 group-hover:text-accent transition-colors" />
              <p className="text-gray-300 font-medium">Drag & drop your 2D blueprints here</p>
              <p className="text-gray-600 text-sm mt-1">or click to browse files</p>
            </div>
          </motion.div>
        )}

        {uploadState === 'uploading' && (
          <motion.div 
            key="uploading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="relative z-10 text-center"
          >
            <div className="w-16 h-16 mx-auto mb-8 relative flex items-center justify-center">
              <UploadCloud size={32} className="text-gray-400" />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-t-2 border-accent rounded-full"
              />
            </div>
            <h2 className="text-xl font-light text-white mb-8 tracking-[0.2em] uppercase">Uploading Blueprint</h2>
            <div className="w-96 h-[1px] bg-white/10 mx-auto relative overflow-hidden">
              <motion.div 
                className="absolute top-0 bottom-0 left-0 bg-accent"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-gray-500 mt-4 font-mono text-[10px] tracking-widest">{progress}%</p>
          </motion.div>
        )}

        {uploadState === 'analyzing' && (
          <motion.div 
            key="analyzing"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="relative z-10 text-center flex flex-col items-center"
          >
            <div className="relative w-32 h-32 mb-10 flex items-center justify-center">
               <Cpu size={24} className="text-blue-400/50 absolute" />
               <motion.div 
                 animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                 transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                 className="absolute inset-0 border border-blue-400/30 rounded-full"
               />
               <motion.div 
                 animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                 transition={{ duration: 2, delay: 1, repeat: Infinity, ease: "easeOut" }}
                 className="absolute inset-0 border border-blue-400/30 rounded-full"
               />
            </div>
            <h2 className="text-xl font-light text-white mb-3 tracking-[0.2em] uppercase">AI Vision Analysis</h2>
            <p className="text-blue-400/70 font-mono text-[10px] tracking-widest">IDENTIFYING STRUCTURAL BOUNDARIES...</p>
          </motion.div>
        )}

        {uploadState === 'extruding' && (
          <motion.div 
            key="extruding"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(5px)' }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center flex flex-col items-center"
          >
            <div className="relative w-40 h-40 mb-10 perspective-1000 flex items-center justify-center">
               <motion.div
                 initial={{ rotateX: 60, rotateZ: 0, y: 20 }}
                 animate={{ rotateZ: 360, y: 0 }}
                 transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                 className="w-32 h-32 border border-accent/40 bg-accent/5 shadow-[0_0_30px_rgba(0,255,135,0.1)] flex items-center justify-center relative"
               >
                 <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: 60 }}
                    transition={{ duration: 3, ease: "easeOut" }}
                    className="absolute bottom-1/2 left-1/2 w-16 -translate-x-1/2 border border-accent/60 bg-accent/10"
                    style={{ transformOrigin: 'bottom' }}
                 />
               </motion.div>
            </div>
            <h2 className="text-xl font-light text-white mb-3 tracking-[0.2em] uppercase">Procedural Extrusion</h2>
            <p className="text-accent/70 font-mono text-[10px] tracking-widest">GENERATING GEOMETRY...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
