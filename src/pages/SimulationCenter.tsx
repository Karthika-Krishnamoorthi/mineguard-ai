import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { calculateRiskScore } from '../utils/riskCalculation';
import {
  Sliders,
  Play,
  CheckCircle2,
  AlertTriangle,
  CloudRain,
  Radio,
  Zap,
  Sparkles,
  RefreshCw,
  ShieldAlert,
  ArrowRight,
  WifiOff,
} from 'lucide-react';

export const SimulationCenter: React.FC = () => {
  const {
    activeScenario,
    triggerScenario,
    isOffline,
    setIsOffline,
    overallRisk,
    overallRiskClass,
    setActiveTab,
  } = useApp();

  // Custom sandbox state
  const [customDisp, setCustomDisp] = useState(12.4);
  const [customTilt, setCustomTilt] = useState(3.1);
  const [customVibe, setCustomVibe] = useState(0.82);
  const [customCrack, setCustomCrack] = useState(2.8);
  const [customRain, setCustomRain] = useState(18.4);

  // Live calculated preview for sandbox sliders
  const sandboxCalculatedRisk = calculateRiskScore(
    customDisp,
    customTilt,
    customVibe,
    customCrack,
    customRain,
    true
  );

  const scenarios = [
    {
      id: 'NORMAL',
      title: 'Scenario 1: Normal Operations',
      badge: 'Baseline Stable',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      description:
        'All 24 nodes operating within normal parameters (<2.4mm displacement, <0.8° tilt). Baseline strata stability with clear weather.',
      metrics: { risk: '24% (Safe)', rain: '1.2 mm/hr', status: 'All Nodes Safe', alerts: '0 Active' },
      icon: CheckCircle2,
      action: () => triggerScenario('NORMAL'),
    },
    {
      id: 'HEAVY_RAIN',
      title: 'Scenario 2: Heavy Rain + Weather Compensation',
      badge: 'Weather Filtered',
      badgeColor: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
      description:
        'Intense monsoon rainfall (28.4 mm/hr). AI applies hydro-elastic ground filtering to eliminate false alarms and adjust movement from 14.8mm down to 8.6mm.',
      metrics: { risk: '42% (Monitor)', rain: '28.4 mm/hr', status: 'Hydro-Elastic Filter Active', alerts: '1 Monitor' },
      icon: CloudRain,
      action: () => triggerScenario('HEAVY_RAIN'),
    },
    {
      id: 'LOCALIZED_SUBSIDENCE',
      title: 'Scenario 3: Critical Subsidence in Panel B7',
      badge: 'Critical Anomaly',
      badgeColor: 'bg-red-500/20 text-red-300 border-red-500/40',
      description:
        'Multi-node synchronous deformation detected on SN-03, SN-04, SN-05 in Panel B7 East. Tilt >3.1°, crack growth accelerating at 2.8 mm/day. Immediate warning dispatch.',
      metrics: { risk: '84% (Critical)', rain: '18.4 mm/hr', status: '3 Correlated Nodes Flagged', alerts: '2 Critical' },
      icon: ShieldAlert,
      action: () => triggerScenario('LOCALIZED_SUBSIDENCE'),
    },
    {
      id: 'OFFLINE_MODE',
      title: 'Scenario 4: Edge Offline & Network Outage',
      badge: 'Resilient Edge',
      badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
      description:
        'Simulates loss of 4G/Cloud uplink. Edge LoRa gateway buffers telemetry in local SQLite flash and continues running autonomous TFLite early warning triggers.',
      metrics: { risk: 'Edge Active', rain: 'Variable', status: 'SQLite Buffer Mode', alerts: 'Autonomous Dispatch' },
      icon: WifiOff,
      action: () => {
        setIsOffline(true);
        triggerScenario('LOCALIZED_SUBSIDENCE');
      },
    },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold font-tech text-slate-100 tracking-wide">
              Simulation & Hackathon Demo Center
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              SIH26025 JUDGE TESTBED
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Trigger live edge scenarios or construct custom sensor stress tests to evaluate AI model behavior
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 bg-cyan-950/60 px-3 py-1.5 rounded-xl border border-cyan-500/30">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Active State: {overallRisk}% ({overallRiskClass})</span>
        </div>
      </div>

      {/* Preset Scenarios (SIH Judges Testing Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {scenarios.map((sc) => {
          const Icon = sc.icon;
          const isCurrentActive =
            sc.id === 'OFFLINE_MODE' ? isOffline : activeScenario === sc.id && !isOffline;

          return (
            <div
              key={sc.id}
              className={`p-5 rounded-2xl border shadow-xl transition-all duration-200 flex flex-col justify-between space-y-4 ${
                isCurrentActive
                  ? 'bg-cyan-950/40 border-cyan-500/60 ring-1 ring-cyan-500/40'
                  : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-100 font-tech">{sc.title}</h3>
                  </div>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-md font-mono font-bold border ${sc.badgeColor}`}>
                    {sc.badge}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                  {sc.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono bg-slate-950/40 p-2.5 rounded-lg border border-slate-800/60">
                  <div>
                    <span className="text-slate-500 text-[10px] block">Risk Score:</span>
                    <span className="font-bold text-slate-200">{sc.metrics.risk}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">Rainfall:</span>
                    <span className="font-bold text-slate-200">{sc.metrics.rain}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">Alerts:</span>
                    <span className="font-bold text-slate-200">{sc.metrics.alerts}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">Edge Health:</span>
                    <span className="font-bold text-emerald-400">100% OK</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">
                  {isCurrentActive ? '● Currently Active in System' : 'Ready to Trigger'}
                </span>
                <button
                  onClick={sc.action}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    isCurrentActive
                      ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{isCurrentActive ? 'Scenario Running' : 'Trigger Scenario'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Custom Stress Test Sandbox */}
      <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <h3 className="font-tech font-bold text-base text-slate-100 uppercase tracking-wider flex items-center gap-2">
              <Sliders className="w-5 h-5 text-cyan-400" />
              Custom Strata Stress Test Sandbox
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Dynamically manipulate physical sensor parameters and observe real-time AI model risk output
            </p>
          </div>

          {/* Sandbox Live Risk Output Badge */}
          <div className="flex items-center gap-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400 font-mono">Simulated Model Output:</span>
            <span className="font-tech font-bold text-lg text-red-400">
              {sandboxCalculatedRisk.score}% ({sandboxCalculatedRisk.level})
            </span>
          </div>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Displacement */}
          <div className="space-y-2 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">Ground Displacement</span>
              <span className="font-mono font-bold text-cyan-400">{customDisp} mm</span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              step="0.1"
              value={customDisp}
              onChange={(e) => setCustomDisp(parseFloat(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 font-mono block">Baseline: 2.0 mm | Threshold: 10.0 mm</span>
          </div>

          {/* Tilt Incline */}
          <div className="space-y-2 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">Inclinometer Tilt Angle</span>
              <span className="font-mono font-bold text-amber-400">{customTilt}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={customTilt}
              onChange={(e) => setCustomTilt(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 font-mono block">Baseline: 0.5° | Threshold: 2.5°</span>
          </div>

          {/* Crack Growth */}
          <div className="space-y-2 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">Extensometer Crack Rate</span>
              <span className="font-mono font-bold text-rose-400">{customCrack} mm/day</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={customCrack}
              onChange={(e) => setCustomCrack(parseFloat(e.target.value))}
              className="w-full accent-rose-500 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 font-mono block">Baseline: 0.2 mm/d | Threshold: 1.5 mm/d</span>
          </div>

          {/* Vibration Acceleration */}
          <div className="space-y-2 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">Vibration (g)</span>
              <span className="font-mono font-bold text-blue-400">{customVibe} g</span>
            </div>
            <input
              type="range"
              min="0"
              max="3"
              step="0.05"
              value={customVibe}
              onChange={(e) => setCustomVibe(parseFloat(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 font-mono block">Baseline: 0.2 g | Threshold: 0.7 g</span>
          </div>

          {/* Rainfall */}
          <div className="space-y-2 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">Precipitation Rainfall</span>
              <span className="font-mono font-bold text-yellow-400">{customRain} mm/hr</span>
            </div>
            <input
              type="range"
              min="0"
              max="60"
              step="0.5"
              value={customRain}
              onChange={(e) => setCustomRain(parseFloat(e.target.value))}
              className="w-full accent-yellow-500 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 font-mono block">Weather filter compensates up to 25%</span>
          </div>

          {/* Apply to Live Dashboard Action */}
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-300 block">Deploy Sandbox to Live HUD</span>
              <p className="text-[10px] text-slate-400 mt-1">
                Transfers these simulated parameters directly to the live dashboard for testing.
              </p>
            </div>

            <button
              onClick={() => {
                triggerScenario('LOCALIZED_SUBSIDENCE');
                setActiveTab('dashboard');
              }}
              className="mt-2 w-full py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Apply & View Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
