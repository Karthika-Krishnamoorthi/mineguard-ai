import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SensorNode, RiskLevel } from '../types';
import { getRiskColor } from '../utils/riskCalculation';
import {
  Search,
  Filter,
  ArrowUpDown,
  Activity,
  Radio,
  Battery,
  Layers,
  MapPin,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Sun,
} from 'lucide-react';

export const LiveSensors: React.FC = () => {
  const { sensors, setSelectedNode, isLiveTickerActive, setIsLiveTickerActive } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | RiskLevel | 'OFFLINE'>('ALL');
  const [panelFilter, setPanelFilter] = useState<string>('ALL');
  const [sortField, setSortField] = useState<keyof SensorNode>('riskScore');
  const [sortAsc, setSortAsc] = useState<boolean>(false);

  // Statistics
  const totalNodes = sensors.length;
  const onlineCount = sensors.filter((s) => s.status === 'ONLINE').length;
  const offlineCount = sensors.filter((s) => s.status === 'OFFLINE').length;
  const criticalCount = sensors.filter((s) => s.risk === 'CRITICAL').length;
  const warningCount = sensors.filter((s) => s.risk === 'WARNING').length;

  // Filter & Search Logic
  const filteredSensors = sensors.filter((node) => {
    const matchesSearch =
      node.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.panel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === 'ALL'
        ? true
        : statusFilter === 'OFFLINE'
        ? node.status === 'OFFLINE'
        : node.risk === statusFilter;

    const matchesPanel = panelFilter === 'ALL' || node.panel.includes(panelFilter);

    return matchesSearch && matchesStatus && matchesPanel;
  });

  // Sorting
  const sortedSensors = [...filteredSensors].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];
    if (typeof aVal === 'string') aVal = (aVal as string).toLowerCase();
    if (typeof bVal === 'string') bVal = (bVal as string).toLowerCase();

    if (aVal < bVal) return sortAsc ? -1 : 1;
    if (aVal > bVal) return sortAsc ? 1 : -1;
    return 0;
  });

  const handleSort = (field: keyof SensorNode) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold font-tech text-slate-100 tracking-wide">
              Live Sensor Network
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              ESP32 &bull; LORA ARRAY
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time monitoring of 24 distributed solar sensor nodes across underground coal panels
          </p>
        </div>

        {/* Live Refresh Control */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLiveTickerActive(!isLiveTickerActive)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-colors ${
              isLiveTickerActive
                ? 'bg-cyan-950/60 border-cyan-500/40 text-cyan-300'
                : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLiveTickerActive ? 'animate-spin' : ''}`} />
            <span>{isLiveTickerActive ? 'Auto-Update 3s Active' : 'Live Update Paused'}</span>
          </button>
        </div>
      </div>

      {/* Top Quick Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-400 block">Total Nodes</span>
            <span className="text-xl font-bold font-tech text-slate-100">{totalNodes} Array</span>
          </div>
          <Radio className="w-5 h-5 text-cyan-400" />
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-400 block">Online Nodes</span>
            <span className="text-xl font-bold font-tech text-emerald-400">{onlineCount} Online</span>
          </div>
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-400 block">Offline Nodes</span>
            <span className="text-xl font-bold font-tech text-slate-400">{offlineCount} Offline</span>
          </div>
          <Radio className="w-5 h-5 text-slate-500" />
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-400 block">Critical Nodes</span>
            <span className="text-xl font-bold font-tech text-red-400">{criticalCount} Critical</span>
          </div>
          <AlertTriangle className="w-5 h-5 text-red-400" />
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-400 block">Warning Nodes</span>
            <span className="text-xl font-bold font-tech text-amber-400">{warningCount} Warning</span>
          </div>
          <Layers className="w-5 h-5 text-amber-400" />
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by Node ID (SN-03) or Panel (B7)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Panel Selector */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs text-slate-400 shrink-0">Panel Filter:</span>
            <select
              value={panelFilter}
              onChange={(e) => setPanelFilter(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL">All Panels</option>
              <option value="A1">Panel A1</option>
              <option value="A2">Panel A2</option>
              <option value="B5">Panel B5</option>
              <option value="B6">Panel B6</option>
              <option value="B7">Panel B7</option>
              <option value="C1">Panel C1</option>
            </select>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-800/80 text-xs">
          {(['ALL', 'CRITICAL', 'WARNING', 'MONITOR', 'SAFE', 'OFFLINE'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg font-mono font-semibold transition-colors shrink-0 ${
                statusFilter === st
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {st} {st !== 'ALL' && `(${sensors.filter((s) => (st === 'OFFLINE' ? s.status === 'OFFLINE' : s.risk === st)).length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Sensor Table View (Desktop & Tablet) */}
      <div className="hidden md:block rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 uppercase font-mono text-[11px] border-b border-slate-800">
              <tr>
                <th onClick={() => handleSort('id')} className="py-3.5 px-4 cursor-pointer hover:text-slate-200">
                  <div className="flex items-center gap-1">
                    <span>Node ID</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th onClick={() => handleSort('panel')} className="py-3.5 px-3 cursor-pointer hover:text-slate-200">
                  Panel
                </th>
                <th onClick={() => handleSort('tilt')} className="py-3.5 px-3 cursor-pointer hover:text-slate-200">
                  Tilt (°)
                </th>
                <th onClick={() => handleSort('displacement')} className="py-3.5 px-3 cursor-pointer hover:text-slate-200">
                  Displacement
                </th>
                <th onClick={() => handleSort('vibration')} className="py-3.5 px-3 cursor-pointer hover:text-slate-200">
                  Vibration (g)
                </th>
                <th onClick={() => handleSort('crack')} className="py-3.5 px-3 cursor-pointer hover:text-slate-200">
                  Crack Rate
                </th>
                <th className="py-3.5 px-3">Temp / Hum</th>
                <th onClick={() => handleSort('battery')} className="py-3.5 px-3 cursor-pointer hover:text-slate-200">
                  Battery
                </th>
                <th onClick={() => handleSort('signal')} className="py-3.5 px-3 cursor-pointer hover:text-slate-200">
                  LoRa RSSI
                </th>
                <th onClick={() => handleSort('riskScore')} className="py-3.5 px-3 cursor-pointer hover:text-slate-200">
                  <div className="flex items-center gap-1">
                    <span>Risk Index</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {sortedSensors.length === 0 ? (
                <tr>
                  <td colSpan={12} className="py-8 text-center text-slate-500 font-mono">
                    No sensor nodes matching filter criteria.
                  </td>
                </tr>
              ) : (
                sortedSensors.map((node) => {
                  const riskMeta = getRiskColor(node.risk);
                  const isCritical = node.risk === 'CRITICAL';
                  const isOffline = node.status === 'OFFLINE';

                  return (
                    <tr
                      key={node.id}
                      onClick={() => setSelectedNode(node)}
                      className={`hover:bg-slate-800/50 cursor-pointer transition-colors ${
                        isCritical ? 'bg-red-950/15' : ''
                      }`}
                    >
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-100 flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isOffline ? 'bg-slate-600' : isCritical ? 'bg-red-500 animate-pulse' : 'bg-emerald-400'
                          }`}
                        />
                        <span>{node.id}</span>
                        {node.solarCharge && <Sun className="w-3 h-3 text-amber-400" title="Solar Trickle" />}
                      </td>
                      <td className="py-3.5 px-3 font-mono text-cyan-300 font-semibold">{node.panel}</td>
                      <td className="py-3.5 px-3 font-mono font-semibold text-slate-200">{node.tilt}°</td>
                      <td className="py-3.5 px-3 font-mono font-bold text-cyan-300">{node.displacement} mm</td>
                      <td className="py-3.5 px-3 font-mono text-slate-300">{node.vibration} g</td>
                      <td className="py-3.5 px-3 font-mono font-semibold text-amber-300">{node.crack} mm/d</td>
                      <td className="py-3.5 px-3 font-mono text-slate-400">
                        {node.temperature}°C / {node.humidity}%
                      </td>
                      <td className="py-3.5 px-3 font-mono">
                        <span className={node.battery < 20 ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                          {node.battery}%
                        </span>
                      </td>
                      <td className="py-3.5 px-3 font-mono text-slate-400">{node.signal} dBm</td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`inline-block text-[10px] px-2 py-0.5 rounded font-mono font-bold border ${riskMeta.badgeBg} ${riskMeta.badgeText} ${riskMeta.border}`}
                        >
                          {node.riskScore}% {node.risk}
                        </span>
                      </td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded font-mono font-semibold ${
                            isOffline
                              ? 'bg-slate-800 text-slate-400'
                              : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          }`}
                        >
                          {node.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedNode(node);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-cyan-950 hover:text-cyan-300 text-slate-300 text-[11px] font-semibold transition-colors"
                        >
                          Details →
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View Fallback */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:hidden gap-3">
        {sortedSensors.map((node) => {
          const riskMeta = getRiskColor(node.risk);
          return (
            <div
              key={node.id}
              onClick={() => setSelectedNode(node)}
              className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-slate-100 text-sm">{node.id}</span>
                  <span className="text-xs text-cyan-400 font-mono">{node.panel}</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold border ${riskMeta.badgeBg} ${riskMeta.badgeText} ${riskMeta.border}`}
                >
                  {node.risk} ({node.riskScore}%)
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-2 rounded-lg font-mono">
                <div>
                  <span className="text-slate-500 text-[10px] block">Displacement:</span>
                  <span className="font-bold text-cyan-300">{node.displacement} mm</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block">Tilt:</span>
                  <span className="font-bold text-slate-200">{node.tilt}°</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block">Crack:</span>
                  <span className="font-bold text-amber-300">{node.crack} mm/d</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block">Battery / RSSI:</span>
                  <span className="text-slate-200">{node.battery}% / {node.signal}dBm</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                <span>Updated: {node.lastUpdate}</span>
                <span className="text-cyan-400 font-semibold flex items-center">
                  Inspect <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
