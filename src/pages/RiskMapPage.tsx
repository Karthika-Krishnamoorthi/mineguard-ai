import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GISRiskMap } from '../components/GISRiskMap';
import { GISZone, SensorNode } from '../types';
import { getRiskColor } from '../utils/riskCalculation';
import {
  Map as MapIcon,
  Layers,
  Radio,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  Maximize2,
  Crosshair,
  Compass,
  FileText,
  Activity,
} from 'lucide-react';

export const RiskMapPage: React.FC = () => {
  const { zones, sensors, selectedZone, setSelectedZone, setSelectedNode, setActiveTab } = useApp();
  const [activeZoneDetail, setActiveZoneDetail] = useState<GISZone>(selectedZone || zones[0]);

  const handleZoneSelect = (zone: GISZone) => {
    setActiveZoneDetail(zone);
    setSelectedZone(zone);
  };

  const riskMeta = getRiskColor(activeZoneDetail.riskLevel);

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold font-tech text-slate-100 tracking-wide">
              GIS AI Risk Map
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              SPATIAL ANOMALY TOPOLOGY
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Underground coal seam strata heatmaps, distributed LoRa telemetry array, and subsidence hazard zones
          </p>
        </div>

        {/* Action button */}
        <button
          onClick={() => setActiveTab('reports')}
          className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-2 transition-colors shadow-md self-start sm:self-auto"
        >
          <FileText className="w-4 h-4" />
          <span>Generate Zone Assessment</span>
        </button>
      </div>

      {/* Main Map Viewport & Zone Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Full-width GIS Map (8 cols) */}
        <div className="lg:col-span-8 flex flex-col">
          <GISRiskMap
            heightClass="h-[520px] lg:h-[580px]"
            onSelectZoneOverride={handleZoneSelect}
          />
        </div>

        {/* Right Zone Detailed Inspection Panel (4 cols) */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between space-y-5">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                  Zone Strata Inspector
                </h3>
              </div>
              <span
                className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold border ${riskMeta.badgeBg} ${riskMeta.badgeText} ${riskMeta.border}`}
              >
                {activeZoneDetail.riskLevel}
              </span>
            </div>

            {/* Zone Selection Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-2.5 text-xs">
              {zones.map((z) => (
                <button
                  key={z.id}
                  onClick={() => handleZoneSelect(z)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition-colors shrink-0 ${
                    activeZoneDetail.id === z.id
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50 font-bold'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {z.code}
                </button>
              ))}
            </div>

            {/* Zone Metrics Card */}
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3 mt-2">
              <div className="flex items-baseline justify-between">
                <div>
                  <h4 className="text-base font-bold text-slate-100 font-tech">{activeZoneDetail.name}</h4>
                  <span className="text-[11px] text-slate-400 font-mono">ID: {activeZoneDetail.id}</span>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold font-tech text-red-400">{activeZoneDetail.riskScore}%</span>
                  <span className="text-[10px] text-slate-400 block">AI Conf: {activeZoneDetail.confidence}%</span>
                </div>
              </div>

              {/* Recommended Action */}
              <div className="p-2.5 rounded-lg bg-red-950/20 border border-red-500/30 text-xs text-red-200 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{activeZoneDetail.recommendedAction}</span>
              </div>
            </div>

            {/* Affected Sensors */}
            <div className="mt-4 space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Telemetry Nodes in Zone ({activeZoneDetail.affectedNodes.length})
              </span>
              <div className="space-y-2">
                {activeZoneDetail.affectedNodes.map((nodeId) => {
                  const nodeObj = sensors.find((s) => s.id === nodeId);
                  if (!nodeObj) return null;
                  const nodeRisk = getRiskColor(nodeObj.risk);

                  return (
                    <div
                      key={nodeId}
                      onClick={() => {
                        setSelectedNode(nodeObj);
                        setActiveTab('sensors');
                      }}
                      className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 hover:border-slate-700 cursor-pointer flex items-center justify-between transition-colors text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-cyan-300">{nodeObj.id}</span>
                        <span className="text-slate-400 font-mono">
                          {nodeObj.displacement}mm / {nodeObj.tilt}°
                        </span>
                      </div>
                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-bold border ${nodeRisk.badgeBg} ${nodeRisk.badgeText} ${nodeRisk.border}`}
                      >
                        {nodeObj.risk}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Primary Contributing Factors */}
            <div className="mt-4 space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Primary Strata Drivers
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeZoneDetail.primaryFactors.map((factor, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 font-mono"
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('prediction')}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Activity className="w-4 h-4 text-cyan-400" />
            <span>View Temporal Forecast for {activeZoneDetail.code}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
