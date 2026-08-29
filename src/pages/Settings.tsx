import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Settings as SettingsIcon,
  Save,
  Bell,
  Sliders,
  Radio,
  ShieldCheck,
  CheckCircle2,
  Lock,
  User,
  RotateCcw,
} from 'lucide-react';

export const Settings: React.FC = () => {
  const { mineInfo } = useApp();

  const [savedSuccess, setSavedSuccess] = useState(false);

  // Thresholds
  const [dispWarn, setDispWarn] = useState(8.0);
  const [dispCrit, setDispCrit] = useState(12.0);
  const [tiltWarn, setTiltWarn] = useState(2.0);
  const [tiltCrit, setTiltCrit] = useState(3.0);
  const [crackWarn, setCrackWarn] = useState(1.5);
  const [crackCrit, setCrackCrit] = useState(2.5);

  // Notification Toggles
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [sirenAuto, setSirenAuto] = useState(true);
  const [loraBeacon, setLoraBeacon] = useState(true);
  const [emailDigest, setEmailDigest] = useState(false);
  const [smsPhone, setSmsPhone] = useState('+91 98765 43210 (Mine Safety Manager)');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
    }, 2500);
  };

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold font-tech text-slate-100 tracking-wide">
              Mine Safety Settings & Calibration
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              DGMS COMPLIANCE
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Threshold calibration, automated siren dispatch channels, and mine geotechnical parameters
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>Save Configuration</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 flex items-center gap-2 text-xs text-emerald-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>
            <strong>Settings Updated:</strong> All safety thresholds and automated early warning dispatch rules synced to edge gateway GW-01.
          </span>
        </div>
      )}

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Section 1: Geotechnical Strata Thresholds */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                Geotechnical Strata Thresholds
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">DGMS Standard</span>
          </div>

          <div className="space-y-4 text-xs">
            {/* Displacement */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Displacement Warning (mm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={dispWarn}
                  onChange={(e) => setDispWarn(parseFloat(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-red-300 font-semibold block mb-1">Displacement Critical (mm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={dispCrit}
                  onChange={(e) => setDispCrit(parseFloat(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-red-500/40 text-red-300 font-mono focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            {/* Tilt Angle */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Tilt Incline Warning (°)</label>
                <input
                  type="number"
                  step="0.1"
                  value={tiltWarn}
                  onChange={(e) => setTiltWarn(parseFloat(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-red-300 font-semibold block mb-1">Tilt Incline Critical (°)</label>
                <input
                  type="number"
                  step="0.1"
                  value={tiltCrit}
                  onChange={(e) => setTiltCrit(parseFloat(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-red-500/40 text-red-300 font-mono focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            {/* Crack Opening */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Crack Rate Warning (mm/d)</label>
                <input
                  type="number"
                  step="0.1"
                  value={crackWarn}
                  onChange={(e) => setCrackWarn(parseFloat(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-red-300 font-semibold block mb-1">Crack Rate Critical (mm/d)</label>
                <input
                  type="number"
                  step="0.1"
                  value={crackCrit}
                  onChange={(e) => setCrackCrit(parseFloat(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-red-500/40 text-red-300 font-mono focus:outline-none focus:border-red-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Early Warning Dispatch Channels */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-cyan-400" />
              <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                Automated Early Warning Dispatch
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">Emergency Alerting</span>
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">SMS Emergency Recipient</label>
              <input
                type="text"
                value={smsPhone}
                onChange={(e) => setSmsPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <span className="text-slate-200 font-semibold block">Mine Surface Siren Trigger</span>
                  <span className="text-[11px] text-slate-400">Automated evacuation audio klaxon on Critical Risk</span>
                </div>
                <input
                  type="checkbox"
                  checked={sirenAuto}
                  onChange={(e) => setSirenAuto(e.target.checked)}
                  className="rounded text-cyan-500 bg-slate-900 border-slate-700 w-4 h-4"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer pt-2 border-t border-slate-800/80">
                <div>
                  <span className="text-slate-200 font-semibold block">LoRa Multicast Emergency Beacon</span>
                  <span className="text-[11px] text-slate-400">Broadcasts emergency flash packet to miners' wearable tags</span>
                </div>
                <input
                  type="checkbox"
                  checked={loraBeacon}
                  onChange={(e) => setLoraBeacon(e.target.checked)}
                  className="rounded text-cyan-500 bg-slate-900 border-slate-700 w-4 h-4"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer pt-2 border-t border-slate-800/80">
                <div>
                  <span className="text-slate-200 font-semibold block">SMS Dispatch to Strata Control Team</span>
                  <span className="text-[11px] text-slate-400">Instant SMS dispatch on Warning & Critical thresholds</span>
                </div>
                <input
                  type="checkbox"
                  checked={smsAlerts}
                  onChange={(e) => setSmsAlerts(e.target.checked)}
                  className="rounded text-cyan-500 bg-slate-900 border-slate-700 w-4 h-4"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Section 3: Mine Information */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                Mine & Seam Geometry
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">Location Context</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Mine Identification</label>
              <input
                type="text"
                disabled
                value={mineInfo.name}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 font-mono"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Primary Seam</label>
                <input
                  type="text"
                  disabled
                  value={mineInfo.seam}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 font-mono"
                />
              </div>
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Working Panel</label>
                <input
                  type="text"
                  disabled
                  value={mineInfo.panel}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: AI Model Calibration Parameters */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-cyan-400" />
              <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                AI Inference Parameters
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">Neural Weights</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <span className="text-slate-200 font-semibold block">Temporal Sampling Frequency</span>
                <span className="text-[11px] text-slate-400">LoRa transmission cycle rate</span>
              </div>
              <span className="font-mono text-cyan-300 font-bold">10 Seconds</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <span className="text-slate-200 font-semibold block">Hydro-Elastic Compensation Dampening</span>
                <span className="text-[11px] text-slate-400">Dynamic soil pore pressure coefficient</span>
              </div>
              <span className="font-mono text-cyan-300 font-bold">α = 0.13 mm/(mm/hr)</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <span className="text-slate-200 font-semibold block">Spatial Correlation Neighborhood</span>
                <span className="text-[11px] text-slate-400">Adjacency radius for cluster detection</span>
              </div>
              <span className="font-mono text-cyan-300 font-bold">R = 150 Meters</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
