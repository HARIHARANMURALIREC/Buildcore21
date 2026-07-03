"use client";

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import BuildingWireframe from './BuildingWireframe';
import { ChevronDown, MousePointer2, Hand, Rotate3D, Scan, Ruler, BoxSelect, Pencil, Layers, Settings, Maximize } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import * as THREE from 'three';

function CameraController({ controlsRef }: { controlsRef: React.MutableRefObject<any> }) {
  const { activePhaseIndex } = useAppContext();
  
  useFrame(() => {
    if (controlsRef.current) {
      // Calculate target Y based on floor height (3) and base offset (-4)
      const targetY = (activePhaseIndex * 3) - 2;
      controlsRef.current.target.y = THREE.MathUtils.lerp(controlsRef.current.target.y, targetY, 0.05);
      controlsRef.current.update();
    }
  });

  return null;
}

export default function DigitalTwin() {
  const { activePhaseData, activePhaseIndex, setActivePhaseIndex } = useAppContext();
  const controlsRef = useRef<any>(null);
  const [viewMode, setViewMode] = useState('3D Model');
  const [showViewDropdown, setShowViewDropdown] = useState(false);

  // Helper to map pill text to phase index, or vice versa if needed
  const floors = ['B1', 'G', '1', '2', '3', '4', '5', 'R'];
  
  // Quick mapping from pill label to phase index
  const getPhaseIndexFromPill = (floor: string) => {
    switch(floor) {
      case 'B1': return 0;
      case 'G': return 1;
      case '3': return 2;
      case '4': return 3;
      case '5': return 4;
      case 'R': return 5;
      default: return -1; // 1 and 2 are skipped in phasesData for simplicity
    }
  };

  const getPillLabelFromPhase = (levelName: string) => {
    if (levelName.includes('B1')) return 'B1';
    if (levelName.includes('G')) return 'G';
    if (levelName.includes('03')) return '3';
    if (levelName.includes('04')) return '4';
    if (levelName.includes('05')) return '5';
    if (levelName.includes('ROOF')) return 'R';
    return '';
  };

  const activePill = getPillLabelFromPhase(activePhaseData.levelName);

  return (
    <div className="w-full h-full relative bg-[#0a0a0a]">
      
      {/* Top Left Toolbar */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-4">
        <div className="relative">
          <div 
            onClick={() => setShowViewDropdown(!showViewDropdown)}
            className="flex items-center gap-2 bg-surface/80 border border-white/5 rounded px-3 py-1.5 cursor-pointer text-gray-300 hover:text-white hover:bg-surface transition-colors"
          >
            <span className="text-xs font-medium">{viewMode}</span>
            <ChevronDown size={14} />
          </div>
          {showViewDropdown && (
            <div className="absolute top-full left-0 mt-1 w-40 bg-[#121212] border border-white/10 rounded overflow-hidden shadow-2xl z-50">
               {['3D Model', '2D Sheets', 'Clash Detection'].map(mode => (
                 <div 
                   key={mode}
                   onClick={() => { setViewMode(mode); setShowViewDropdown(false); }}
                   className={`px-3 py-2 text-xs cursor-pointer transition-colors ${viewMode === mode ? 'bg-accent/10 text-accent font-medium' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`}
                 >
                   {mode}
                 </div>
               ))}
            </div>
          )}
        </div>
        
        <div className="flex items-center bg-surface/80 border border-white/5 rounded overflow-hidden">
          <button className="p-2 text-accent bg-accent/10 border-r border-white/5 hover:bg-surface"><MousePointer2 size={16} /></button>
          <button className="p-2 text-gray-400 hover:text-white border-r border-white/5 hover:bg-surface"><Hand size={16} /></button>
          <button className="p-2 text-gray-400 hover:text-white border-r border-white/5 hover:bg-surface"><Rotate3D size={16} /></button>
          <button className="p-2 text-gray-400 hover:text-white border-r border-white/5 hover:bg-surface"><Scan size={16} /></button>
          <button className="p-2 text-gray-400 hover:text-white border-r border-white/5 hover:bg-surface"><BoxSelect size={16} /></button>
          <button className="p-2 text-gray-400 hover:text-white border-r border-white/5 hover:bg-surface"><Pencil size={16} /></button>
          <button className="p-2 text-gray-400 hover:text-white border-r border-white/5 hover:bg-surface"><Layers size={16} /></button>
          <button className="p-2 text-gray-400 hover:text-white border-r border-white/5 hover:bg-surface"><Settings size={16} /></button>
          <button className="p-2 text-gray-400 hover:text-white hover:bg-surface"><Maximize size={16} /></button>
        </div>
      </div>

      {/* Top Right View Cube (Placeholder SVG) */}
      <div className="absolute top-4 right-8 z-10 opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
        <svg width="60" height="60" viewBox="0 0 100 100">
           <polygon points="50,10 90,30 90,70 50,90 10,70 10,30" fill="none" stroke="#666" strokeWidth="1" />
           <polygon points="50,10 50,50 90,30" fill="none" stroke="#666" strokeWidth="1" />
           <polygon points="50,10 10,30 50,50" fill="none" stroke="#666" strokeWidth="1" />
           <polygon points="50,50 90,70 50,90 10,70" fill="none" stroke="#666" strokeWidth="1" />
           <text x="50" y="25" fill="#aaa" fontSize="10" textAnchor="middle">TOP</text>
           <text x="80" y="55" fill="#aaa" fontSize="10" textAnchor="middle">S</text>
           <text x="20" y="55" fill="#aaa" fontSize="10" textAnchor="middle">W</text>
           
           <text x="50" y="-5" fill="#fff" fontSize="12" textAnchor="middle" fontWeight="bold">N</text>
           <text x="105" y="55" fill="#fff" fontSize="12" textAnchor="middle" fontWeight="bold">E</text>
           <text x="50" y="105" fill="#fff" fontSize="12" textAnchor="middle" fontWeight="bold">S</text>
           <text x="-5" y="55" fill="#fff" fontSize="12" textAnchor="middle" fontWeight="bold">W</text>
        </svg>
      </div>

      {/* Bottom Left Properties Card */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={`card-${activePhaseData.id}`}
          initial={{ opacity: 0, x: -20, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="absolute bottom-6 left-6 z-10 w-48 bg-surface/90 border border-white/10 rounded-lg p-4 backdrop-blur-md"
        >
          <h3 className="text-[10px] uppercase font-bold text-accent tracking-widest mb-1">{activePhaseData.levelName}</h3>
          <p className="text-xs text-white font-medium mb-4">{activePhaseData.label}</p>
          
          <div className="flex flex-col gap-3">
             <div>
               <p className="text-[9px] text-gray-500 uppercase tracking-widest">Elevation</p>
               <p className="text-xs text-gray-200 font-semibold">{activePhaseData.elevation}</p>
             </div>
             <div>
               <p className="text-[9px] text-gray-500 uppercase tracking-widest">Slab Thickness</p>
               <p className="text-xs text-gray-200 font-semibold">{activePhaseData.slabThickness}</p>
             </div>
             <div>
               <p className="text-[9px] text-gray-500 uppercase tracking-widest">Concrete</p>
               <p className="text-xs text-gray-200 font-semibold">{activePhaseData.concrete}</p>
             </div>
             <div>
               <p className="text-[9px] text-gray-500 uppercase tracking-widest">Area</p>
               <p className="text-xs text-gray-200 font-semibold">{activePhaseData.area}</p>
             </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom Center Floor Selector */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex bg-surface/80 border border-white/10 rounded-lg overflow-hidden backdrop-blur-md">
         {floors.map((floor) => {
           const idx = getPhaseIndexFromPill(floor);
           const isClickable = idx !== -1;
           return (
             <button 
               key={floor} 
               onClick={() => isClickable && setActivePhaseIndex(idx)}
               className={`w-10 h-10 flex items-center justify-center text-xs font-semibold transition-colors ${
                 floor === activePill 
                   ? 'bg-accent text-black' 
                   : isClickable
                     ? 'text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer'
                     : 'text-gray-600 cursor-not-allowed'
               }`}
             >
               {floor}
             </button>
           );
         })}
      </div>
      {/* Render based on view mode */}
      {viewMode === '3D Model' ? (
        <Canvas 
          camera={{ position: [30, 15, 30], fov: 45 }}
          className="w-full h-full"
        >
          <color attach="background" args={['#0a0a0a']} />
          
          <ambientLight intensity={0.4} />
          <directionalLight position={[10, 20, 10]} intensity={0.8} />
          <directionalLight position={[-10, 20, -10]} intensity={0.3} />
          
          <Grid 
            infiniteGrid 
            fadeDistance={100} 
            cellColor="#333" 
            sectionColor="#666" 
            cellThickness={0.5} 
            sectionThickness={1} 
            position={[0, -4, 0]} 
          />
          
          <CameraController controlsRef={controlsRef} />
          <OrbitControls 
            ref={controlsRef}
            makeDefault 
            minPolarAngle={Math.PI / 4} 
            maxPolarAngle={Math.PI / 2 - 0.05} 
            enablePan={true}
            enableZoom={true}
          />
          
          <BuildingWireframe />
        </Canvas>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-white/10 m-12 bg-surface/20 rounded-xl relative">
          <Layers size={48} className="text-gray-600 mb-4" />
          <h2 className="text-xl text-gray-400 font-medium">{viewMode} View</h2>
          <p className="text-sm text-gray-600 mt-2 text-center max-w-sm">This module integrates with Autodesk Forge or equivalent viewers to display {viewMode.toLowerCase()}.</p>
        </div>
      )}
    </div>
  );
}
