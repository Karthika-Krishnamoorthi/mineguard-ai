import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SensorNode, GISZone, RiskLevel } from '../types';
import { getRiskColor } from '../utils/riskCalculation';
import {
  Layers,
  Radio,
  CloudRain,
  Eye,
  Crosshair,
  ZoomIn,
  ZoomOut,
  Maximize2,
  ChevronRight,
  Battery,
  Wifi,
  Compass,
  AlertTriangle,
  Info,
} from 'lucide-react';

interface GISRiskMapProps {
  interactive?: boolean;
  heightClass?: string;
  onSelectNodeOverride?: (node: SensorNode) => void;
  onSelectZoneOverride?: (zone: GISZone) => void;
}

export const GISRiskMap: React.FC<GISRiskMapProps> = ({
  interactive = true,
  heightClass = 'h-[440px] lg:h-[500px]',
  onSelectNodeOverride,
  onSelectZoneOverride,
}) => {
  const {
    sensors,
    zones,
    weather,
    selectedNode,
    setSelectedNode,
    selectedZone,
    setSelectedZone,
    setActiveTab,
  } = useApp();

  // Layer toggles
  const [showSensors, setShowSensors] = useState(true);
  const [showZones, setShowZones] = useState(true);
  const [showGateway, setShowGateway] = useState(true);
  const [showWeather, setShowWeather] = useState(true);
  const [showGalleries, setShowGalleries] = useState(true);
  const [showGrid, setShowGrid] = useState(true);

  // Map viewport zoom
  const [zoomLevel, setZoomLevel] = useState(1);
  const [hoveredNode, setHoveredNode] = useState<SensorNode | null>(null);

  // Active popup on map
  const [activeMapPopupNode, setActiveMapPopupNode] = useState<SensorNode | null>(null);

  const handleNodeClick = (node: SensorNode, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveMapPopupNode(node);
    if (onSelectNodeOverride) {
      onSelectNodeOverride(node);
    } else {
      setSelectedNode(node);
    }
  };

  const handleZoneClick = (zone: GISZone, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onSelectZoneOverride) {
      onSelectZoneOverride(zone);
    } else {
      setSelectedZone(zone);
    }
  };

  return (
    <div className={`relative w-full ${heightClass} rounded-2xl bg-slate-950/90 border border-slate-800 overflow-hidden shadow-2xl flex flex-col`}>
      {/* Top Map HUD Bar */}
      <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Title & Coordinate HUD */}
        <div className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-lg">
          <Compass className="w-4 h-4 text-cyan-400 animate-spin-slow" />
          <span className="font-tech font-bold text-xs text-slate-200 tracking-wider">GIS MINE SUBSIDENCE MAP</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
            23.794°N 86.438°E
          </span>
        </div>

        {/* Layer Toggles & Actions */}
        <div className="pointer-events-auto flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 p-1 rounded-xl backdrop-blur-md shadow-lg text-[11px]">
          <button
            onClick={() => setShowSensors(!showSensors)}
            className={`px-2 py-1 rounded-lg transition-colors flex items-center gap-1 ${
              showSensors ? 'bg-cyan-950/70 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Toggle Sensor Nodes"
          >
            <Radio className="w-3 h-3" />
            <span className="hidden sm:inline">Sensors</span>
          </button>

          <button
            onClick={() => setShowZones(!showZones)}
            className={`px-2 py-1 rounded-lg transition-colors flex items-center gap-1 ${
              showZones ? 'bg-amber-950/70 text-amber-300 border border-amber-500/30' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Toggle Risk Heat Zones"
          >
            <Layers className="w-3 h-3" />
            <span className="hidden sm:inline">Zones</span>
          </button>

          <button
            onClick={() => setShowGateway(!showGateway)}
            className={`px-2 py-1 rounded-lg transition-colors flex items-center gap-1 ${
              showGateway ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-500/30' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Toggle LoRa Gateway"
          >
            <Radio className="w-3 h-3 text-emerald-400" />
            <span className="hidden sm:inline">Gateway</span>
          </button>

          <div className="h-4 w-px bg-slate-800" />

          {/* Zoom controls */}
          <button
            onClick={() => setZoomLevel(prev => Math.min(1.8, prev + 0.2))}
            className="p-1 text-slate-400 hover:text-slate-200 rounded"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoomLevel(prev => Math.max(0.8, prev - 0.2))}
            className="p-1 text-slate-400 hover:text-slate-200 rounded"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoomLevel(1)}
            className="p-1 text-slate-400 hover:text-slate-200 rounded"
            title="Reset Zoom"
          >
            <Crosshair className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Interactive SVG Canvas */}
      <div
        className="flex-1 w-full h-full relative cursor-grab active:cursor-grabbing overflow-hidden bg-slate-950"
        onClick={() => setActiveMapPopupNode(null)}
      >
        <svg
          viewBox="0 0 1000 600"
          className="w-full h-full transition-transform duration-300 select-none"
          style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
        >
          <defs>
            {/* Grid Pattern */}
            <pattern id="gisGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.8" strokeOpacity="0.6" />
              <circle cx="0" cy="0" r="1" fill="#334155" />
            </pattern>

            {/* Radial Risk Gradients */}
            <radialGradient id="criticalHeat" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#ef4444" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="warningHeat" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f97316" stopOpacity="0.35" />
              <stop offset="70%" stopColor="#f97316" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="monitorHeat" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#eab308" stopOpacity="0.3" />
              <stop offset="80%" stopColor="#eab308" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="gatewayCoverage" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.12" />
              <stop offset="75%" stopColor="#06b6d4" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </radialGradient>

            {/* Glow Filters */}
            <filter id="glow-filter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Grid */}
          {showGrid && <rect width="1000" height="600" fill="url(#gisGrid)" />}

          {/* Mine Boundary Outline */}
          <polygon
            points="80,60 920,40 950,540 60,560"
            fill="#090f1e"
            stroke="#1e3a5f"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            className="transition-colors"
          />

          {/* Underground Galleries / Pillar Corridors */}
          {showGalleries && (
            <g opacity="0.45" stroke="#334155" strokeWidth="1" strokeDasharray="3 3">
              {/* Main Haulage Roads */}
              <line x1="120" y1="180" x2="880" y2="180" />
              <line x1="120" y1="320" x2="880" y2="320" />
              <line x1="120" y1="460" x2="880" y2="460" />
              {/* Cross-cuts */}
              <line x1="300" y1="100" x2="300" y2="520" />
              <line x1="520" y1="100" x2="520" y2="520" />
              <line x1="740" y1="100" x2="740" y2="520" />
            </g>
          )}

          {/* LoRa Gateway Tower & Coverage Radius (2.8km) */}
          {showGateway && (
            <g>
              <circle cx="500" cy="280" r="320" fill="url(#gatewayCoverage)" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.5" />
              <circle cx="500" cy="280" r="6" fill="#06b6d4" filter="url(#glow-filter)" />
              <circle cx="500" cy="280" r="14" fill="none" stroke="#06b6d4" strokeWidth="1.5" className="animate-ping" style={{ transformOrigin: '500px 280px' }} />
              {/* Gateway Label */}
              <text x="500" y="260" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="var(--font-tech)">
                LORA GATEWAY GW-01 (2.8km)
              </text>
            </g>
          )}

          {/* Mine Coal Seam Panels & Risk Zones */}
          {showZones &&
            zones.map((zone) => {
              const rx = zone.x * 10;
              const ry = zone.y * 6;
              const rw = zone.width * 10;
              const rh = zone.height * 6;

              let fillStyle = '#10b98115';
              let strokeStyle = '#10b98150';
              let heatUrl = null;

              if (zone.riskLevel === 'CRITICAL') {
                fillStyle = 'url(#criticalHeat)';
                strokeStyle = '#ef4444';
                heatUrl = 'url(#criticalHeat)';
              } else if (zone.riskLevel === 'WARNING') {
                fillStyle = 'url(#warningHeat)';
                strokeStyle = '#f97316';
                heatUrl = 'url(#warningHeat)';
              } else if (zone.riskLevel === 'MONITOR') {
                fillStyle = 'url(#monitorHeat)';
                strokeStyle = '#eab308';
                heatUrl = 'url(#monitorHeat)';
              }

              return (
                <g
                  key={zone.id}
                  onClick={(e) => handleZoneClick(zone, e)}
                  className="cursor-pointer transition-all duration-300 hover:opacity-90"
                >
                  {/* Heatmap Ellipse */}
                  {heatUrl && (
                    <ellipse
                      cx={rx + rw / 2}
                      cy={ry + rh / 2}
                      rx={rw * 0.75}
                      ry={rh * 0.75}
                      fill={heatUrl}
                    />
                  )}

                  {/* Panel Perimeter Box */}
                  <rect
                    x={rx}
                    y={ry}
                    width={rw}
                    height={rh}
                    rx="8"
                    fill={fillStyle}
                    stroke={strokeStyle}
                    strokeWidth={zone.riskLevel === 'CRITICAL' ? '2' : '1'}
                    className={zone.riskLevel === 'CRITICAL' ? 'animate-pulse' : ''}
                  />

                  {/* Zone Label */}
                  <rect
                    x={rx + 8}
                    y={ry + 8}
                    width={90}
                    height={22}
                    rx="4"
                    fill="#0f172a"
                    fillOpacity="0.85"
                    stroke={strokeStyle}
                    strokeWidth="0.8"
                  />
                  <text
                    x={rx + 14}
                    y={ry + 23}
                    fill="#e2e8f0"
                    fontSize="11"
                    fontWeight="bold"
                    fontFamily="var(--font-tech)"
                  >
                    {zone.name}
                  </text>

                  {/* Risk Score Pill */}
                  <text
                    x={rx + rw - 12}
                    y={ry + 23}
                    textAnchor="end"
                    fill={zone.riskLevel === 'CRITICAL' ? '#f87171' : zone.riskLevel === 'WARNING' ? '#fb923c' : '#4ade80'}
                    fontSize="10"
                    fontWeight="bold"
                    fontFamily="var(--font-mono)"
                  >
                    {zone.riskScore}% RISK
                  </text>
                </g>
              );
            })}

          {/* Weather Station on Surface */}
          {showWeather && (
            <g transform="translate(860, 90)">
              <rect x="-40" y="-20" width="80" height="40" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1" />
              <text x="0" y="-4" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold">
                WEATHER STN
              </text>
              <text x="0" y="12" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="var(--font-mono)">
                {weather.rainfall} mm/hr
              </text>
            </g>
          )}

          {/* 24 Distributed ESP32 Sensor Nodes */}
          {showSensors &&
            sensors.map((node) => {
              const cx = node.x * 10;
              const cy = node.y * 6;
              const riskColor = getRiskColor(node.risk);
              const isSelected = selectedNode?.id === node.id || activeMapPopupNode?.id === node.id;
              const isCritical = node.risk === 'CRITICAL';
              const isOffline = node.status === 'OFFLINE';

              return (
                <g
                  key={node.id}
                  onClick={(e) => handleNodeClick(node, e)}
                  onMouseEnter={() => setHoveredNode(node)}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="cursor-pointer transition-transform duration-200 hover:scale-125"
                  style={{ transformOrigin: `${cx}px ${cy}px` }}
                >
                  {/* Neighbor Connection Link Lines (if critical/warning) */}
                  {isCritical &&
                    node.neighbors.map((neighborId) => {
                      const n = sensors.find((s) => s.id === neighborId);
                      if (!n) return null;
                      return (
                        <line
                          key={`${node.id}-${n.id}`}
                          x1={cx}
                          y1={cy}
                          x2={n.x * 10}
                          y2={n.y * 6}
                          stroke="#ef4444"
                          strokeWidth="1.5"
                          strokeDasharray="4 3"
                          strokeOpacity="0.7"
                        />
                      );
                    })}

                  {/* Pulsing halo for Critical nodes */}
                  {isCritical && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="18"
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="1.5"
                      className="animate-ping"
                      style={{ transformOrigin: `${cx}px ${cy}px` }}
                    />
                  )}

                  {/* Selected ring */}
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="14"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2"
                    />
                  )}

                  {/* Outer circle */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isCritical ? '8' : '6'}
                    fill={isOffline ? '#475569' : riskColor.fill}
                    stroke="#0f172a"
                    strokeWidth="2"
                    filter="url(#glow-filter)"
                  />

                  {/* Node ID label */}
                  <text
                    x={cx}
                    y={cy + (isCritical ? 18 : 15)}
                    textAnchor="middle"
                    fill={isCritical ? '#fca5a5' : '#cbd5e1'}
                    fontSize="9"
                    fontWeight="bold"
                    fontFamily="var(--font-mono)"
                    className="select-none pointer-events-none drop-shadow"
                  >
                    {node.id}
                  </text>
                </g>
              );
            })}
        </svg>

        {/* Sensor Node Pop-up Card when Clicked */}
        {activeMapPopupNode && (
          <div
            className="absolute z-30 w-72 rounded-xl bg-slate-900/95 border border-slate-700 shadow-2xl p-3 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200"
            style={{
              left: `${Math.min(70, Math.max(10, activeMapPopupNode.x))}%`,
              top: `${Math.min(60, Math.max(15, activeMapPopupNode.y))}%`,
              transform: 'translate(-50%, -100%) translateY(-12px)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="font-tech font-bold text-sm text-slate-100">{activeMapPopupNode.id}</span>
                <span className="text-xs text-slate-400 font-mono">{activeMapPopupNode.panel}</span>
              </div>
              <span
                className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold border ${
                  getRiskColor(activeMapPopupNode.risk).badgeBg
                } ${getRiskColor(activeMapPopupNode.risk).badgeText} ${
                  getRiskColor(activeMapPopupNode.risk).border
                }`}
              >
                {activeMapPopupNode.risk}
              </span>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-2 my-2.5 text-[11px]">
              <div className="p-1.5 rounded bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400 text-[10px] block">Tilt:</span>
                <span className="font-mono font-bold text-slate-200">{activeMapPopupNode.tilt}°</span>
              </div>
              <div className="p-1.5 rounded bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400 text-[10px] block">Displacement:</span>
                <span className="font-mono font-bold text-cyan-300">{activeMapPopupNode.displacement} mm</span>
              </div>
              <div className="p-1.5 rounded bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400 text-[10px] block">Crack Rate:</span>
                <span className="font-mono font-bold text-amber-300">{activeMapPopupNode.crack} mm/day</span>
              </div>
              <div className="p-1.5 rounded bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400 text-[10px] block">Battery / Signal:</span>
                <span className="font-mono font-semibold text-slate-200">
                  {activeMapPopupNode.battery}% / {activeMapPopupNode.signal}dBm
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[10px] text-slate-400">
              <span>Updated: {activeMapPopupNode.lastUpdate}</span>
              <button
                onClick={() => {
                  setSelectedNode(activeMapPopupNode);
                  setActiveTab('sensors');
                }}
                className="px-2.5 py-1 rounded bg-cyan-600 hover:bg-cyan-500 text-white font-semibold flex items-center gap-1 transition-colors"
              >
                <span>View Node</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Map Legend */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/90 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Risk Legend */}
        <div className="flex items-center gap-3">
          <span className="text-slate-400 font-semibold text-[11px] font-sans">STATUS LEGEND:</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 glow-green" />
            <span className="text-slate-300 text-[11px]">SAFE (&lt;30%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 glow-yellow" />
            <span className="text-slate-300 text-[11px]">MONITOR (31-50%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 glow-orange" />
            <span className="text-slate-300 text-[11px]">WARNING (51-70%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 glow-red animate-pulse" />
            <span className="text-red-400 font-bold text-[11px]">CRITICAL (&gt;70%)</span>
          </div>
        </div>

        {/* Selected Zone Quick Info */}
        {selectedZone ? (
          <div className="flex items-center gap-2 text-[11px] bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
            <span className="text-slate-400">Selected Zone:</span>
            <span className="font-semibold text-cyan-300">{selectedZone.name}</span>
            <span className="text-slate-500">|</span>
            <span className="text-amber-400 font-mono">{selectedZone.recommendedAction}</span>
          </div>
        ) : (
          <div className="text-[11px] text-slate-500">Click any sensor marker or coal seam zone for detailed analysis</div>
        )}
      </div>
    </div>
  );
};
