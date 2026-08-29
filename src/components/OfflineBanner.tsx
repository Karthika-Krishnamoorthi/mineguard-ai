import React from 'react';
import { useApp } from '../context/AppContext';
import { WifiOff, Radio, Cpu, RefreshCw, CheckCircle } from 'lucide-react';

export const OfflineBanner: React.FC = () => {
  const { isOffline, pendingSyncCount, syncStatus, restoreNetworkAndSync } = useApp();

  if (!isOffline && syncStatus === 'IDLE') return null;

  return (
    <div className="w-full bg-gradient-to-r from-amber-950/90 via-slate-900/95 to-amber-950/90 border-b border-amber-500/40 px-4 py-2.5 shadow-lg backdrop-blur-md z-20">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        {/* Left Side: Status Info */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-7 h-7 rounded-md bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
            <WifiOff className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-amber-400 tracking-wide font-tech">OFFLINE EDGE MODE</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-mono">
                LOCAL MONITORING ACTIVE
              </span>
            </div>
            <p className="text-[11px] text-slate-300">
              Cloud synchronization paused. Autonomous ESP32 LoRa gateway is actively processing anomalies locally.
            </p>
          </div>
        </div>

        {/* Center: Real-time Edge Metrics */}
        <div className="flex items-center gap-4 text-[11px] text-slate-300 font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-400" />
            <span className="text-slate-400">Internet:</span>
            <span className="text-red-400 font-bold">OFFLINE</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400">LoRa:</span>
            <span className="text-cyan-300 font-bold">CONNECTED</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-slate-400">Edge ML:</span>
            <span className="text-emerald-400 font-bold">ACTIVE</span>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-950/60 px-2 py-0.5 rounded border border-slate-800">
            <span className="text-slate-400">Pending Sync:</span>
            <span className="text-amber-300 font-bold">{pendingSyncCount} records</span>
          </div>
        </div>

        {/* Right Side: Restore Button */}
        <div>
          {syncStatus === 'SYNCING' ? (
            <button
              disabled
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-900/60 border border-cyan-500/40 text-cyan-200 font-medium cursor-not-allowed text-xs"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Syncing 18 Records...</span>
            </button>
          ) : syncStatus === 'SYNCED' ? (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 font-medium text-xs">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Sync Complete</span>
            </div>
          ) : (
            <button
              onClick={restoreNetworkAndSync}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 font-medium transition-colors text-xs"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Restore Cloud Sync</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
