import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SensorNode } from '../types';
import { getRiskColor } from '../utils/riskCalculation';
import {
  X,
  MapPin,
  Battery,
  Radio,
  Clock,
  TrendingUp,
  AlertTriangle,
  BrainCircuit,
  Sun,
  Activity,
  Layers,
  ArrowRight,
  ShieldAlert,
  Download,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
} from 'recharts';

export const SensorDetailDrawer: React.FC = () => {
  const { selectedNode, setSelectedNode, setActiveTab, addAlert } = useApp();
  const [activeMetricTab, setActiveMetricTab] = useState<'displacement' | 'tilt' | 'crack' | 'risk'>('displacement');

  if (!selectedNode) return null;

  const riskMeta = getRiskColor(selectedNode.risk);

  const handleCreateAlert = () => {
    addAlert({
      severity: selectedNode.risk,
      title: `Manual anomaly flag on ${selectedNode.id} (${selectedNode.panel})`,
      location: `Mine Gallery ${selectedNode.panel}`,
      nodeId: selectedNode.id,
      riskScore: selectedNode.riskScore,
      confidence: 90,
      detectedFactors: [
        `Operator flagged displacement: ${selectedNode.displacement}mm`,
        `Tilt angle: ${selectedNode.tilt}°`,
        `Crack growth: ${selectedNode.crack}mm/day`,
      ],
      status: 'ACTIVE',
      actionRecommended: 'Physical inspection dispatched via safety control console.',
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/70 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
      <div
        className="w-full max-w-xl bg-slate-900 border-l border-slate-800 h-full shadow-2xl flex flex-col overflow-y-auto animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800/80 bg-slate-950/60 sticky top-0 z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-tech font-bold text-lg text-slate-100">{selectedNode.id}</h3>
                <span
                  className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded border ${riskMeta.badgeBg} ${riskMeta.badgeText} ${riskMeta.border}`}
                >
                  {selectedNode.risk}
                </span>
                {selectedNode.solarCharge && (
                  <span className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono">
                    <Sun className="w-3 h-3 text-amber-400" /> Solar
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-cyan-400" />
                <span>Panel {selectedNode.panel} &bull; Lat: {selectedNode.latitude.toFixed(4)}, Lng: {selectedNode.longitude.toFixed(4)}</span>
              </p>
            </div>
          </div>

          <button
            onClick={() => setSelectedNode(null)}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-4 sm:p-6 space-y-5 flex-1">
          {/* Main Risk & Hardware Health Header */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col items-center justify-center text-center">
              <span className="text-[11px] text-slate-400">AI Risk Score</span>
              <span className={`text-2xl font-tech font-bold ${riskMeta.text} mt-0.5`}>
                {selectedNode.riskScore}%
              </span>
              <span className="text-[10px] text-slate-500 font-mono">Confidence 91%</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col items-center justify-center text-center">
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <Battery className="w-3.5 h-3.5 text-emerald-400" /> Battery
              </span>
              <span className="text-2xl font-tech font-bold text-slate-100 mt-0.5">
                {selectedNode.battery}%
              </span>
              <span className="text-[10px] text-emerald-400 font-mono">Solar Trickle On</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col items-center justify-center text-center">
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <Radio className="w-3.5 h-3.5 text-cyan-400" /> LoRa RSSI
              </span>
              <span className="text-2xl font-tech font-bold text-cyan-300 mt-0.5">
                {selectedNode.signal}
              </span>
              <span className="text-[10px] text-slate-500 font-mono">dBm (Strong)</span>
            </div>
          </div>

          {/* Primary Sensor Readings Grid */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-cyan-400" /> Real-time Strata Telemetry
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Displacement</span>
                <span className="font-mono font-bold text-base text-cyan-300">{selectedNode.displacement} mm</span>
                <span className="text-[9px] text-red-400 block mt-0.5">▲ +43% in 30m</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Tilt Angle</span>
                <span className="font-mono font-bold text-base text-amber-300">{selectedNode.tilt}°</span>
                <span className="text-[9px] text-slate-500 block mt-0.5">Threshold 2.5°</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Crack Rate</span>
                <span className="font-mono font-bold text-base text-rose-300">{selectedNode.crack} mm/d</span>
                <span className="text-[9px] text-red-400 block mt-0.5">High Growth</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Vibration (g)</span>
                <span className="font-mono font-bold text-base text-slate-200">{selectedNode.vibration} g</span>
                <span className="text-[9px] text-slate-500 block mt-0.5">0.1-1.0 range</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Temperature</span>
                <span className="font-mono font-bold text-base text-slate-200">{selectedNode.temperature}°C</span>
                <span className="text-[9px] text-slate-500 block mt-0.5">Normal</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Humidity</span>
                <span className="font-mono font-bold text-base text-slate-200">{selectedNode.humidity}%</span>
                <span className="text-[9px] text-slate-500 block mt-0.5">Atmospheric</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Rainfall</span>
                <span className="font-mono font-bold text-base text-blue-300">{selectedNode.rainfall} mm/h</span>
                <span className="text-[9px] text-blue-400 block mt-0.5">Surface gauge</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Soil Moisture</span>
                <span className="font-mono font-bold text-base text-blue-300">{selectedNode.soilMoisture}%</span>
                <span className="text-[9px] text-slate-500 block mt-0.5">Saturated</span>
              </div>
            </div>
          </div>

          {/* AI Anomaly Explanation Card */}
          <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30">
            <div className="flex items-center gap-2 mb-1.5 text-xs font-semibold text-cyan-300">
              <BrainCircuit className="w-4 h-4 text-cyan-400" />
              <span>AI Anomaly Explanation</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Displacement on {selectedNode.id} increased rapidly over the last 30 minutes. Correlates with adjacent nodes{' '}
              <span className="font-mono font-bold text-cyan-300">{selectedNode.neighbors.join(', ')}</span>. Observed ground deformation exceeds the learned weather hydro-elastic response curve.
            </p>
          </div>

          {/* 24-Hour Telemetry Trend Charts */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-300">24-Hour Historical Trend</span>

              <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800 text-[10px]">
                {(['displacement', 'tilt', 'crack', 'risk'] as const).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveMetricTab(key)}
                    className={`px-2 py-1 rounded capitalize transition-colors ${
                      activeMetricTab === key
                        ? 'bg-cyan-950 text-cyan-300 font-bold border border-cyan-500/40'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={selectedNode.history || []}>
                  <defs>
                    <linearGradient id="metricGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '8px',
                      fontSize: '11px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey={activeMetricTab === 'risk' ? 'riskScore' : activeMetricTab}
                    stroke="#06b6d4"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#metricGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Neighboring Correlated Nodes */}
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Neighbouring Spatial Cluster
            </span>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {selectedNode.neighbors.map((nId) => (
                <div
                  key={nId}
                  className="p-2 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between"
                >
                  <span className="font-mono text-cyan-300 font-bold">{nId}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                    Correlated
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-950/80 flex items-center justify-between gap-3">
          <button
            onClick={() => {
              setSelectedNode(null);
              setActiveTab('riskmap');
            }}
            className="flex-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>View on GIS Map</span>
          </button>

          <button
            onClick={handleCreateAlert}
            className="flex-1 px-3 py-2 rounded-xl bg-red-950/80 hover:bg-red-900/80 border border-red-500/40 text-red-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
            <span>Create Alert</span>
          </button>
        </div>
      </div>
    </div>
  );
};
