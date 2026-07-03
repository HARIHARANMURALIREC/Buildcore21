import { 
  Home, 
  FolderKanban, 
  MapPin, 
  Box, 
  ClipboardList, 
  ShieldCheck, 
  HardHat, 
  FileText, 
  BarChart2, 
  Settings 
} from 'lucide-react';

const navItems = [
  { icon: Home, label: 'Home', active: true },
  { icon: FolderKanban, label: 'Projects' },
  { icon: MapPin, label: 'Site' },
  { icon: Box, label: 'BIM' },
  { icon: ClipboardList, label: 'Tasks' },
  { icon: ShieldCheck, label: 'Quality' },
  { icon: HardHat, label: 'Safety' },
  { icon: FileText, label: 'Documents' },
  { icon: BarChart2, label: 'Reports' },
];

export default function SidebarNav() {
  return (
    <nav className="w-20 h-full bg-[#0a0a0a] border-r border-white/5 flex flex-col items-center py-4 z-20 relative shrink-0">
      <div className="flex-1 w-full flex flex-col items-center gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button 
              key={item.label}
              className={`w-16 h-16 rounded-xl flex flex-col items-center justify-center gap-1 transition-colors ${
                item.active 
                  ? 'bg-surface/50 text-accent' 
                  : 'text-gray-400 hover:text-gray-200 hover:bg-surface/30'
              }`}
            >
              <Icon size={20} className={item.active ? 'text-accent' : ''} />
              <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
            </button>
          );
        })}
      </div>
      
      <div className="w-full flex flex-col items-center pb-2">
        <button className="w-16 h-16 rounded-xl flex flex-col items-center justify-center gap-1 text-gray-400 hover:text-gray-200 hover:bg-surface/30 transition-colors">
          <Settings size={20} />
        </button>
      </div>
    </nav>
  );
}
