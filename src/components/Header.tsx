import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Bell,
  Radio,
  Sliders,
  LogOut,
  ChevronDown,
  Clock,
  Shield,
  Activity,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Menu,
} from 'lucide-react';
import { ScenarioType } from '../types';

interface HeaderProps {
  onToggleMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleMobileMenu }) => {
  const {
    mineInfo,
    user,
    logout,
    activeScenario,
    triggerScenario,
    isOffline,
    alerts,
    setActiveTab,
    isLiveTickerActive,
    setIsLiveTickerActive,
  } = useApp();

  const [time, setTime] = useState<string>('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showScenarioMenu, setShowScenarioMenu] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const activeAlerts = alerts.filter(a => a.status === 'ACTIVE');
  const criticalCount = activeAlerts.filter(a => a.severity === 'CRITICAL').length;

  const scenarios: { id: ScenarioType; label: string; desc: string; color: string }[] = [
    { id: 'NORMAL', label: '1. Normal Baseline', desc: 'Risk 24% - All nodes safe', color: 'text-emerald-400' },
    { id: 'HEAVY_RAIN', label: '2. Heavy Rain', desc: 'Rainfall 35 mm/hr - Weather compensated', color: 'text-yellow-400' },
    { id: 'LOCALIZED_SUBSIDENCE', label: '3. Localized Subsidence', desc: 'SN-03/04 Critical - 84% Risk', color: 'text-red-400' },
    { id: 'SENSOR_FAILURE', label: '4. Sensor Failure', desc: 'SN-08 0% Battery Offline', color: 'text-amber-400' },
    { id: 'NETWORK_OUTAGE', label: '5. Network Outage', desc: 'Offline Edge Mode active', color: 'text-orange-400' },
  ];

  return (
    <header className="h-16 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-4 lg:px-6 flex items-center justify-between z-20 shrink-0">
      {/* Left side: Mobile menu toggle + Mine metadata */}
      <div className="flex items-center gap-3 md:gap-4">
        {onToggleMobileMenu && (
          <button
            onClick={onToggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        {/* Mine Location & Panel Details */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-xs">
            <span className="text-slate-400">Mine:</span>
            <span className="font-semibold text-slate-100">{mineInfo.name}</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">Panel:</span>
            <span className="font-mono font-bold text-cyan-400">{mineInfo.panel}</span>
          </div>

          {/* Prominent Live Mode Indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-semibold text-cyan-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="tracking-wide text-[11px] font-mono">LIVE MONITORING</span>
          </div>
        </div>
      </div>

      {/* Right side: Clock, Scenario quick switch, Alerts, User Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Live Clock */}
        <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-400 font-mono bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-slate-800">
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
          <span>{time || '09:24:00 AM'}</span>
        </div>

        {/* Scenario Switcher dropdown for quick presentation */}
        <div className="relative">
          <button
            onClick={() => {
              setShowScenarioMenu(!showScenarioMenu);
              setShowNotifications(false);
              setShowUserMenu(false);
            }}
            className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs text-slate-200 transition-colors"
          >
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline text-slate-400">Scenario:</span>
            <span className="font-medium text-cyan-300 truncate max-w-[110px]">
              {activeScenario.replace('_', ' ')}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showScenarioMenu && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl bg-slate-900/95 border border-slate-800 shadow-2xl p-2 z-50 backdrop-blur-xl">
              <div className="px-3 py-2 border-b border-slate-800 text-xs font-semibold text-slate-400 flex items-center justify-between">
                <span>SIMULATION SCENARIOS</span>
                <span className="text-[10px] text-cyan-400 font-mono">SIH DEMO</span>
              </div>
              <div className="py-1 space-y-1">
                {scenarios.map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => {
                      triggerScenario(sc.id);
                      setShowScenarioMenu(false);
                    }}
                    className={`w-full text-left p-2 rounded-lg text-xs transition-colors flex items-start justify-between ${
                      activeScenario === sc.id
                        ? 'bg-cyan-950/60 border border-cyan-500/40 text-cyan-200'
                        : 'hover:bg-slate-800/70 text-slate-300'
                    }`}
                  >
                    <div>
                      <div className={`font-semibold ${sc.color}`}>{sc.label}</div>
                      <div className="text-[10px] text-slate-400">{sc.desc}</div>
                    </div>
                    {activeScenario === sc.id && (
                      <span className="w-2 h-2 rounded-full bg-cyan-400 mt-1 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
              <div className="mt-1 pt-1.5 border-t border-slate-800 text-center">
                <button
                  onClick={() => {
                    setActiveTab('simulation');
                    setShowScenarioMenu(false);
                  }}
                  className="text-[11px] text-cyan-400 hover:text-cyan-300 font-medium"
                >
                  Open Full Simulation Center →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Notification Bell with Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowScenarioMenu(false);
              setShowUserMenu(false);
            }}
            className="relative p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-slate-100 transition-colors"
            title="System Alerts"
          >
            <Bell className="w-4 h-4" />
            {criticalCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm shadow-red-500/50 animate-pulse">
                {criticalCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-slate-900/95 border border-slate-800 shadow-2xl p-3 z-50 backdrop-blur-xl">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-semibold text-slate-200">Active Mine Alerts</span>
                </div>
                <span className="text-[11px] text-slate-400 font-mono">{activeAlerts.length} Active</span>
              </div>

              <div className="py-2 space-y-2 max-h-72 overflow-y-auto">
                {activeAlerts.length === 0 ? (
                  <div className="py-6 text-center text-xs text-slate-500">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto mb-2 opacity-50" />
                    No active warnings or anomalies.
                  </div>
                ) : (
                  activeAlerts.map((alt) => (
                    <div
                      key={alt.id}
                      onClick={() => {
                        setActiveTab('alerts');
                        setShowNotifications(false);
                      }}
                      className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 hover:border-slate-700 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold ${
                            alt.severity === 'CRITICAL'
                              ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                              : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                          }`}
                        >
                          {alt.severity}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">{alt.timestamp}</span>
                      </div>
                      <p className="text-xs font-medium text-slate-200 line-clamp-1">{alt.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{alt.location}</p>
                    </div>
                  ))
                )}
              </div>

              <div className="pt-2 border-t border-slate-800 text-center">
                <button
                  onClick={() => {
                    setActiveTab('alerts');
                    setShowNotifications(false);
                  }}
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-medium"
                >
                  View All in Alert Center →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar & Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
              setShowScenarioMenu(false);
            }}
            className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <div className="w-7 h-7 rounded-md bg-gradient-to-tr from-cyan-600 to-blue-500 flex items-center justify-center text-white text-xs font-bold shadow-inner">
              SA
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-xs font-semibold text-slate-200 leading-tight">{user.name}</div>
              <div className="text-[10px] text-slate-400 leading-none truncate max-w-[90px]">DGMS Officer</div>
            </div>
            <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-slate-400" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl bg-slate-900/95 border border-slate-800 shadow-2xl p-2 z-50 backdrop-blur-xl">
              <div className="p-2 border-b border-slate-800">
                <p className="text-xs font-semibold text-slate-200">{user.name}</p>
                <p className="text-[11px] text-cyan-400 font-mono">{user.email}</p>
                <span className="inline-block mt-1 text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                  {user.role}
                </span>
              </div>
              <div className="py-1">
                <button
                  onClick={() => {
                    setActiveTab('settings');
                    setShowUserMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-300 hover:bg-slate-800 transition-colors"
                >
                  System Preferences
                </button>
                <button
                  onClick={() => {
                    setActiveTab('health');
                    setShowUserMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-300 hover:bg-slate-800 transition-colors"
                >
                  Gateway & Network Health
                </button>
              </div>
              <div className="pt-1 border-t border-slate-800">
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-red-400 hover:bg-red-950/40 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
