import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Activity,
  Server,
  Cpu,
  Wifi,
  Cloud,
  HardDrive,
  Sun,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Zap,
  Play,
  RotateCcw,
} from 'lucide-react';

export const SystemHealth: React.FC = () => {
  const { systemHealth, isOffline, setIsOffline, sensors } = useApp();
  const [isRunningDiagnostic, setIsRunningDiagnostic] = useState(false);
  const [diagnosticComplete, setDiagnosticComplete] = useState(false);

  const handleRunDiagnostics = () => {
    setIsRunningDiagnostic(true);
    setDiagnosticComplete(false);
    setTimeout(() => {
      setIsRunningDiagnostic(false);
      setDiagnosticComplete(true);
    }, 1200);
  };

  const lowBatteryCount = sensors.filter((s) => s.battery < 30).length;

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold font-tech text-slate-100 tracking-wide">
              System Health & Edge Diagnostics
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              ALL SUBSYSTEMS NOMINAL
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Edge diagnostics, LoRa telemetry latency, offline SQLite buffers, and solar power health
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRunDiagnostics}
            disabled={isRunningDiagnostic}
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-2 transition-colors shadow-md"
          >
            {isRunningDiagnostic ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Running Edge Audit...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Run System Self-Test</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Diagnostics Success Banner */}
      {diagnosticComplete && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 flex items-center justify-between text-xs text-emerald-300">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>
              <strong>Diagnostic Complete:</strong> All 24 node transceivers verified. Gateway GW-01 latency 12ms. Zero calibration drift detected.
            </span>
          </div>
          <button
            onClick={() => setDiagnosticComplete(false)}
            className="text-emerald-400 font-bold hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 6 Subsystem Diagnostics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Gateway Subsystem */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <Server className="w-5 h-5 text-cyan-400" />
              <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                LoRa Gateway Concentrator
              </h3>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              GW-01 ACTIVE
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span>Connected Nodes:</span>
              <span className="font-mono font-bold text-slate-100">24 / 24 Nodes</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Average Gateway RSSI:</span>
              <span className="font-mono font-bold text-cyan-300">-68 dBm</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Signal-to-Noise Ratio (SNR):</span>
              <span className="font-mono font-bold text-slate-100">+9.2 dB</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Packet Delivery Rate:</span>
              <span className="font-mono font-bold text-emerald-400">99.8%</span>
            </div>
          </div>
        </div>

        {/* Edge AI Engine */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <Cpu className="w-5 h-5 text-cyan-400" />
              <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                Edge AI Inference Engine
              </h3>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              TFLite Micro
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span>Inference Latency:</span>
              <span className="font-mono font-bold text-cyan-300">42 ms / window</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Model Quantization:</span>
              <span className="font-mono font-bold text-slate-100">INT8 (48 KB RAM)</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Multi-Sensor Fusion Rate:</span>
              <span className="font-mono font-bold text-slate-100">10 Hz Sampling</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Anomaly Detection Accuracy:</span>
              <span className="font-mono font-bold text-emerald-400">94.8% F1-Score</span>
            </div>
          </div>
        </div>

        {/* Cloud Synchronization & Edge Offline Buffers */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <Cloud className="w-5 h-5 text-cyan-400" />
              <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                Cloud Sync & Buffers
              </h3>
            </div>
            <span
              className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold border ${
                isOffline
                  ? 'bg-red-500/20 text-red-400 border-red-500/30'
                  : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
              }`}
            >
              {isOffline ? 'OFFLINE BUFFERING' : 'ONLINE SYNCED'}
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span>Sync Status:</span>
              <span className="font-mono font-bold text-slate-100">
                {isOffline ? 'Offline (0%)' : `${systemHealth.cloudSync}% Synchronized`}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Pending Queued Records:</span>
              <span className="font-mono font-bold text-amber-300">
                {isOffline ? '18 records queued' : '0 pending'}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Gateway Uplink:</span>
              <span className="font-mono font-bold text-slate-100">4G LTE / Satellite Failover</span>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">Simulate Offline Mode:</span>
              <button
                onClick={() => setIsOffline(!isOffline)}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] font-mono text-cyan-300"
              >
                {isOffline ? 'Go Online' : 'Go Offline'}
              </button>
            </div>
          </div>
        </div>

        {/* Local Storage / SQLite DB */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <HardDrive className="w-5 h-5 text-cyan-400" />
              <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                Edge SQLite Storage
              </h3>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              FLASH DISK
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span>Storage Used:</span>
              <span className="font-mono font-bold text-slate-100">8.4 MB / 64 MB (13%)</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Historical Buffer Capacity:</span>
              <span className="font-mono font-bold text-cyan-300">45 Days Offline Retention</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Database Integrity:</span>
              <span className="font-mono font-bold text-emerald-400">WAL Mode &bull; Clean</span>
            </div>
          </div>
        </div>

        {/* Solar & Battery Health */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <Sun className="w-5 h-5 text-amber-400" />
              <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                Solar MPPT & Batteries
              </h3>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
              TRICKLE CHARGE
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span>Average Battery Level:</span>
              <span className="font-mono font-bold text-emerald-400">87.4%</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Low Battery Nodes (&lt;30%):</span>
              <span className="font-mono font-bold text-slate-100">{lowBatteryCount} Nodes</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Expected Node Autonomy:</span>
              <span className="font-mono font-bold text-cyan-300">180 Days without Sun</span>
            </div>
          </div>
        </div>

        {/* Calibration & Zero Drift */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <RotateCcw className="w-5 h-5 text-cyan-400" />
              <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                Auto-Zero Calibration
              </h3>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              LOCKED
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span>Last Calibration Check:</span>
              <span className="font-mono font-bold text-slate-100">4.2 hours ago</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Thermal Drift Offset:</span>
              <span className="font-mono font-bold text-cyan-300">&lt; 0.02 mm / 10°C</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Inclinometer Bias:</span>
              <span className="font-mono font-bold text-emerald-400">0.001° Compensated</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
