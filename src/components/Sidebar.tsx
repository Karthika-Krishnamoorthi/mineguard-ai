import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  Activity,
  BrainCircuit,
  Map as MapIcon,
  CloudRain,
  AlertTriangle,
  Radio,
  FileText,
  Cpu,
  Layers,
  Sliders,
  Settings,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  WifiOff,
  Wifi,
  Sparkles,
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  const { activeTab, setActiveTab, alerts, isOffline, activeScenario } = useApp();

  const activeAlertsCount = alerts.filter(a => a.status === 'ACTIVE' && a.severity === 'CRITICAL').length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'sensors', label: 'Live Sensors', icon: Activity, badge: '24 Nodes' },
    { id: 'prediction', label: 'AI Prediction', icon: BrainCircuit, highlight: true },
    { id: 'riskmap', label: 'Risk Map', icon: MapIcon },
    { id: 'weather', label: 'Weather Intel', icon: CloudRain },
    { 
      id: 'alerts', 
      label: 'Alert Center', 
      icon: AlertTriangle, 
      badge: activeAlertsCount > 0 ? `${activeAlertsCount} Crit` : undefined,
      badgeColor: 'bg-red-500/20 text-red-400 border border-red-500/40' 
    },
    { id: 'network', label: 'Sensor Network', icon: Radio },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'health', label: 'System Health', icon: Cpu },
    { id: 'architecture', label: 'Architecture', icon: Layers },
    { id: 'simulation', label: 'Simulation', icon: Sliders, special: true },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside
      className={`relative flex flex-col border-r border-slate-800/80 bg-slate-950/95 backdrop-blur-md transition-all duration-300 z-30 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-800/70">
        {!collapsed ? (
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-500/40 shadow-inner">
              <ShieldCheck className="w-6 h-6 text-cyan-400" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-tech font-bold text-lg tracking-wider text-slate-100">MineGuard</span>
                <span className="text-xs px-1.5 py-0.5 rounded font-mono font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">AI</span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Mine Safety Intelligence</p>
            </div>
          </div>
        ) : (
          <div className="mx-auto">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-cyan-500/20 border border-cyan-500/40">
              <ShieldCheck className="w-6 h-6 text-cyan-400" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950 animate-pulse" />
            </div>
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden md:flex items-center justify-center w-7 h-7 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* SIH 2026 Tag */}
      {!collapsed && (
        <div className="mx-3 mt-3 px-3 py-1.5 rounded-md bg-slate-900/90 border border-slate-800/80 flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>SIH26025 Prototype</span>
          </div>
          <span className="text-[10px] px-1 rounded bg-slate-800 text-slate-400 font-mono">B-07</span>
        </div>
      )}

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all group relative ${
                isActive
                  ? 'bg-cyan-950/50 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              } ${item.special ? 'border-dashed border-amber-500/30' : ''}`}
              title={collapsed ? item.label : undefined}
            >
              <Icon
                className={`w-4 h-4 shrink-0 transition-colors ${
                  isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-slate-200'
                }`}
              />

              {!collapsed && (
                <div className="flex-1 flex items-center justify-between truncate">
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                        item.badgeColor || 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
              )}

              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r bg-cyan-400 shadow-sm shadow-cyan-400/50" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Status Card */}
      <div className="p-3 border-t border-slate-800/70 bg-slate-950/60">
        {!collapsed ? (
          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800/80 space-y-2 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">System Status</span>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${isOffline ? 'bg-amber-400 animate-ping' : 'bg-emerald-400'}`} />
                <span className={`font-semibold ${isOffline ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {isOffline ? 'OFFLINE (EDGE)' : 'ONLINE'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-slate-400 pt-1 border-t border-slate-800/60 text-[10px]">
              <span className="flex items-center gap-1">
                {isOffline ? <WifiOff className="w-3 h-3 text-amber-400" /> : <Wifi className="w-3 h-3 text-cyan-400" />}
                LoRa GW-01:
              </span>
              <span className="text-slate-200 font-mono">CONNECTED</span>
            </div>

            <div className="flex items-center justify-between text-slate-400 text-[10px]">
              <span>Last Sync:</span>
              <span className="text-slate-200 font-mono">{isOffline ? '18 pending' : '2 min ago'}</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 py-1">
            <span
              className={`w-3 h-3 rounded-full ${isOffline ? 'bg-amber-400' : 'bg-emerald-400'}`}
              title={isOffline ? 'Offline Edge Mode' : 'System Online'}
            />
          </div>
        )}
      </div>
    </aside>
  );
};
