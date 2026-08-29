import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AlertItem, RiskLevel } from '../types';
import { getRiskColor } from '../utils/riskCalculation';
import {
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldAlert,
  ArrowUpRight,
  Check,
  Zap,
  Filter,
  Search,
  Layers,
  Map as MapIcon,
} from 'lucide-react';

export const AlertCenter: React.FC = () => {
  const { alerts, acknowledgeAlert, escalateAlert, resolveAlert, setActiveTab, setSelectedNode, sensors } = useApp();

  const [activeTabFilter, setActiveTabFilter] = useState<'ALL' | RiskLevel | 'RESOLVED'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Statistics
  const criticalCount = alerts.filter((a) => a.severity === 'CRITICAL' && a.status !== 'RESOLVED').length;
  const warningCount = alerts.filter((a) => a.severity === 'WARNING' && a.status !== 'RESOLVED').length;
  const monitorCount = alerts.filter((a) => a.severity === 'MONITOR' && a.status !== 'RESOLVED').length;
  const resolvedCount = alerts.filter((a) => a.status === 'RESOLVED').length;

  const filteredAlerts = alerts.filter((alt) => {
    const matchesSearch =
      alt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alt.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (alt.nodeId && alt.nodeId.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesFilter =
      activeTabFilter === 'ALL'
        ? true
        : activeTabFilter === 'RESOLVED'
        ? alt.status === 'RESOLVED'
        : alt.severity === activeTabFilter && alt.status !== 'RESOLVED';

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold font-tech text-slate-100 tracking-wide">
              Mine Safety Alert Center
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold bg-red-500/15 text-red-400 border border-red-500/30">
              EARLY WARNING DISPATCH
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time strata anomaly alerts, escalation workflows, and automated DGMS inspection triggers
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
          <Clock className="w-4 h-4 text-cyan-400" />
          <span>Automated 24/7 Strata Surveillance</span>
        </div>
      </div>

      {/* Top Alert Counter Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div
          onClick={() => setActiveTabFilter('CRITICAL')}
          className={`p-4 rounded-xl border cursor-pointer transition-all ${
            activeTabFilter === 'CRITICAL'
              ? 'bg-red-950/50 border-red-500/60 ring-1 ring-red-500/40 shadow-lg'
              : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Critical Alerts</span>
            <AlertCircle className="w-4 h-4 text-red-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-tech text-red-400">{criticalCount}</span>
            <span className="text-[10px] text-red-400 font-mono">Immediate Action</span>
          </div>
        </div>

        <div
          onClick={() => setActiveTabFilter('WARNING')}
          className={`p-4 rounded-xl border cursor-pointer transition-all ${
            activeTabFilter === 'WARNING'
              ? 'bg-amber-950/50 border-amber-500/60 ring-1 ring-amber-500/40 shadow-lg'
              : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Warning Alerts</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-tech text-amber-400">{warningCount}</span>
            <span className="text-[10px] text-amber-400 font-mono">Elevated Trend</span>
          </div>
        </div>

        <div
          onClick={() => setActiveTabFilter('MONITOR')}
          className={`p-4 rounded-xl border cursor-pointer transition-all ${
            activeTabFilter === 'MONITOR'
              ? 'bg-yellow-950/50 border-yellow-500/60 ring-1 ring-yellow-500/40 shadow-lg'
              : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Monitor Alerts</span>
            <Layers className="w-4 h-4 text-yellow-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-tech text-yellow-400">{monitorCount}</span>
            <span className="text-[10px] text-yellow-400 font-mono">Sub-threshold</span>
          </div>
        </div>

        <div
          onClick={() => setActiveTabFilter('RESOLVED')}
          className={`p-4 rounded-xl border cursor-pointer transition-all ${
            activeTabFilter === 'RESOLVED'
              ? 'bg-emerald-950/50 border-emerald-500/60 ring-1 ring-emerald-500/40 shadow-lg'
              : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Resolved</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-tech text-emerald-400">{resolvedCount + 28}</span>
            <span className="text-[10px] text-emerald-400 font-mono">Verified Safe</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto text-xs">
          {(['ALL', 'CRITICAL', 'WARNING', 'MONITOR', 'RESOLVED'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTabFilter(tab)}
              className={`px-3 py-1.5 rounded-xl font-mono font-semibold transition-colors shrink-0 ${
                activeTabFilter === tab
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search alerts by location or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto opacity-70" />
            <h3 className="text-base font-bold text-slate-200">No Alerts Found</h3>
            <p className="text-xs text-slate-400">All mine sensors in this category are operating within nominal baseline parameters.</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const riskMeta = getRiskColor(alert.severity);
            const isResolved = alert.status === 'RESOLVED';
            const isCritical = alert.severity === 'CRITICAL' && !isResolved;

            return (
              <div
                key={alert.id}
                className={`p-5 rounded-2xl bg-slate-900/90 border transition-all duration-200 shadow-xl ${
                  isCritical ? 'border-red-500/50 bg-red-950/10' : 'border-slate-800'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  {/* Left Alert Details */}
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[10px] px-2.5 py-0.5 rounded-md font-mono font-bold border ${riskMeta.badgeBg} ${riskMeta.badgeText} ${riskMeta.border}`}
                      >
                        {alert.severity}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{alert.id}</span>
                      <span className="text-slate-600">&bull;</span>
                      <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        {alert.timestamp}
                      </span>
                      <span className="text-slate-600">&bull;</span>
                      <span className="text-xs font-mono text-cyan-300 font-semibold">{alert.status}</span>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-slate-100 font-sans">{alert.title}</h3>
                      <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{alert.location}</span>
                        {alert.nodeId && (
                          <span className="font-mono text-cyan-300 font-bold ml-1">({alert.nodeId})</span>
                        )}
                      </p>
                    </div>

                    {/* Detected Anomaly Factors */}
                    <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1.5">
                      <span className="text-[11px] font-semibold text-slate-400 block uppercase tracking-wider">
                        Detected Strata Factors:
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-300">
                        {alert.detectedFactors.map((factor, idx) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                            <span>{factor}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Recommended Action */}
                    <div className="p-2.5 rounded-lg bg-red-950/20 border border-red-500/20 text-xs text-red-200 flex items-start gap-2">
                      <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span><strong>Recommended Action:</strong> {alert.actionRecommended}</span>
                    </div>
                  </div>

                  {/* Right Action Controls & Scores */}
                  <div className="flex flex-col sm:flex-row lg:flex-col items-end justify-between gap-3 shrink-0 lg:w-48 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-800">
                    <div className="text-right">
                      <div className="text-2xl font-bold font-tech text-red-400">{alert.riskScore}% Risk</div>
                      <span className="text-[10px] text-slate-400 font-mono">Confidence: {alert.confidence}%</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap lg:flex-col gap-2 w-full">
                      {alert.nodeId && (
                        <button
                          onClick={() => {
                            const foundNode = sensors.find((s) => s.id === alert.nodeId);
                            if (foundNode) {
                              setSelectedNode(foundNode);
                              setActiveTab('sensors');
                            } else {
                              setActiveTab('riskmap');
                            }
                          }}
                          className="flex-1 px-3 py-1.5 rounded-lg bg-cyan-950/70 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-200 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                        >
                          <MapIcon className="w-3.5 h-3.5" />
                          <span>View on Map</span>
                        </button>
                      )}

                      {alert.status === 'ACTIVE' && (
                        <>
                          <button
                            onClick={() => acknowledgeAlert(alert.id)}
                            className="flex-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                          >
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Acknowledge</span>
                          </button>
                          <button
                            onClick={() => escalateAlert(alert.id)}
                            className="flex-1 px-3 py-1.5 rounded-lg bg-red-950/80 hover:bg-red-900/80 border border-red-500/40 text-red-200 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5 text-red-400" />
                            <span>Escalate</span>
                          </button>
                        </>
                      )}

                      {alert.status !== 'RESOLVED' && (
                        <button
                          onClick={() => resolveAlert(alert.id)}
                          className="flex-1 px-3 py-1.5 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Resolve</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
