"use client";

import Navbar from './Navbar';
import LeftSidebar from '../sidebar/LeftSidebar';
import RightSidebar from '../sidebar/RightSidebar';
import DigitalTwin from '../canvas/DigitalTwin';
import PlaceholderModule from '../modules/PlaceholderModule';
import TasksModule from '../modules/TasksModule';
import BimUploadModule from '../modules/BimUploadModule';
import FinanceModule from '../modules/FinanceModule';
import QualityModule from '../modules/QualityModule';
import LaborModule from '../modules/LaborModule';
import SiteModule from '../modules/SiteModule';
import SafetyModule from '../modules/SafetyModule';
import DocumentsModule from '../modules/DocumentsModule';
import ReportsModule from '../modules/ReportsModule';
import InventoryModule from '../modules/InventoryModule';
import { AppProvider, useAppContext } from '@/context/AppContext';
import { AnimatePresence, motion } from 'framer-motion';
import { Map, Building, Layers, CheckSquare, ShieldCheck, HardHat, FileText, BarChart3, Users, Package } from 'lucide-react';

function DashboardContent() {
  const { activeModule, isModelGenerated } = useAppContext();

  const getModuleIcon = (module: string) => {
    switch (module) {
      case 'Site': return Map;
      case 'Projects': return Building;
      case 'BIM': return Layers;
      case 'Tasks': return CheckSquare;
      case 'Quality': return ShieldCheck;
      case 'Safety': return HardHat;
      case 'Labor': return Users;
      case 'Store': return Package;
      case 'Documents': return FileText;
      case 'Reports': return BarChart3;
      default: return Layers;
    }
  };

  return (
    <div className="flex-1 flex flex-row overflow-hidden relative">
      <LeftSidebar />
      
      <AnimatePresence mode="wait">
        {activeModule === 'BIM' ? (
          !isModelGenerated ? (
            <BimUploadModule key="bim-upload" />
          ) : (
            <motion.div 
              key="bim-model"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-row relative h-full"
            >
              <main className="flex-1 relative h-full">
                {/* Subtle gradient overlay to blend 3D canvas with sidebars */}
                <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />
                
                <DigitalTwin />
              </main>

              <RightSidebar />
            </motion.div>
          )
        ) : activeModule === 'Tasks' ? (
          <TasksModule key="tasks" />
        ) : activeModule === 'Projects' ? (
          <FinanceModule key="projects-finance" />
        ) : activeModule === 'Quality' ? (
          <QualityModule key="quality" />
        ) : activeModule === 'Labor' ? (
          <LaborModule key="labor" />
        ) : activeModule === 'Site' ? (
          <SiteModule key="site" />
        ) : activeModule === 'Safety' ? (
          <SafetyModule key="safety" />
        ) : activeModule === 'Store' ? (
          <InventoryModule key="store" />
        ) : activeModule === 'Documents' ? (
          <DocumentsModule key="documents" />
        ) : activeModule === 'Reports' ? (
          <ReportsModule key="reports" />
        ) : (
          <PlaceholderModule 
            key={activeModule}
            title={activeModule} 
            icon={getModuleIcon(activeModule)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function DashboardLayout() {
  return (
    <AppProvider>
      <div className="h-screen w-full flex flex-col bg-background text-foreground overflow-hidden font-sans">
        <Navbar />
        <DashboardContent />
      </div>
    </AppProvider>
  );
}
