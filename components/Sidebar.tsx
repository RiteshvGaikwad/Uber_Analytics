
import React from 'react';
import { ModuleId } from '../types';
import { 
  LayoutDashboard, 
  Database, 
  BarChart3, 
  Zap, 
  Terminal, 
  FileCode, 
  TrendingUp, 
  Briefcase, 
  Github,
  Map,
  Clock,
  CircleDollarSign,
  Eraser
} from 'lucide-react';

interface SidebarProps {
  activeModule: ModuleId;
  onSelect: (id: ModuleId) => void;
}

const MENU_ITEMS = [
  { id: ModuleId.PROJECT_OVERVIEW, label: '1. Project Overview', icon: Briefcase },
  { id: ModuleId.DATASET_SCHEMA, label: '2. Schema Design', icon: Database },
  { id: ModuleId.DATA_CLEANING, label: '3. Data Cleaning', icon: Eraser },
  { id: ModuleId.FEATURE_ENGINEERING, label: '4. Feature Engineering', icon: FileCode },
  { id: ModuleId.PEAK_HOUR_ANALYSIS, label: '5. Peak Analysis', icon: Clock },
  { id: ModuleId.TRIP_DISTANCE, label: '6. Distance Analysis', icon: Map },
  { id: ModuleId.FARE_PATTERNS, label: '7. Fare Patterns', icon: CircleDollarSign },
  { id: ModuleId.SURGE_PRICING, label: '8. Surge Insights', icon: Zap },
  { id: ModuleId.SQL_ANALYSIS, label: '9. SQL Deep Dive', icon: Terminal },
  { id: ModuleId.DASHBOARD_DESIGN, label: '10. Dashboard UX', icon: LayoutDashboard },
  { id: ModuleId.INSIGHT_STORYTELLING, label: '11. Storytelling', icon: TrendingUp },
  { id: ModuleId.RESUME_BUILDER, label: '12. Resume Prep', icon: Briefcase },
  { id: ModuleId.GITHUB_README, label: '13. GitHub Ready', icon: Github },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeModule, onSelect }) => {
  return (
    <div className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 overflow-y-auto z-50">
      <div className="p-6">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <div className="bg-white text-black p-1 rounded font-black text-sm tracking-tighter">UBER</div>
          <span className="tracking-tight text-slate-300 font-medium">Analytics</span>
        </h1>
        <p className="text-[10px] text-slate-500 uppercase mt-1 tracking-widest font-bold">Data Science Masterclass</p>
      </div>
      
      <nav className="mt-4 px-2">
        {MENU_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-all duration-200 text-sm mb-1 ${
              activeModule === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="absolute bottom-0 w-full p-4 border-t border-slate-800 bg-slate-900/50 backdrop-blur">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span>Gemini AI Connected</span>
        </div>
      </div>
    </div>
  );
};
