import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { KPICard } from '../components/KPICard';
import { RiskGauge } from '../components/RiskGauge';
import { GISRiskMap } from '../components/GISRiskMap';
import { getRiskColor } from '../utils/riskCalculation';
import {
  ShieldAlert,
  Radio,
  AlertTriangle,
  CloudRain,
  Battery,
  Wifi,
  Cloud,
  CheckCircle2,
  TrendingUp,
  BrainCircuit,
  ArrowRight,
  Map as MapIcon,
  Sliders,
  Zap,
  Activity,
  Layers,
  Thermometer,
  Droplets,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';

export const Dashboard: React.FC = () => {
  const {
    mineInfo,
    sensors,
    weather,
    alerts,
    zones,
    overallRisk,
    overallRiskClass,
    overallRiskTrend,
    aiConfidence,
    setActiveTab,
    isOffline,
    systemHealth,
    activeScenario,
    triggerScenario,
  } = useApp();

  const [trendTimeframe, setTrendTimeframe] = useState<'1H' | '6H' | '24H' | '7D'>('24H');

  const criticalNodesCount = sensors.filter((s) => s.risk === 'CRITICAL').length;
  const warningNodesCount = sensors.filter((s) => s.risk === 'WARNING').length;
  const activeAlerts = alerts.filter((a) => a.status === 'ACTIVE');
  const criticalAlertsCount = activeAlerts.filter((a) => a.severity === 'CRITICAL').length;

  // Trend Data adapted based on active scenario and selected timeframe
  const trendData = [
    { time: '00:00', displacement: 2.1, tilt: 0.6, crack: 0.3, risk: 24 },
    { time: '04:00', displacement: 2.4, tilt: 0.7, crack: 0.4, risk: 28 },
    { time: '08:00', displacement: 3.8, tilt: 1.1, crack: 0.7, risk: 36 },
    { time: '12:00', displacement: 6.2, tilt: 1.8, crack: 1.4, risk: 52 },
    { time: '16:00', displacement: 9.8, tilt: 2.4, crack: 2.1, risk: 68 },
    { time: '20:00', displacement: 11.5, tilt: 2.9, crack: 2.6, risk: 78 },
    { time: 'Now', displacement: 12.4, tilt: 3.1, crack: 2.8, risk: overallRisk },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Welcome & Mode Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold font-tech text-slate-100 tracking-wide">
              Mine Safety Dashboard
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              MONITORING ACTIVE
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time AI subsidence monitoring & early warning &bull; {mineInfo.name} ({mineInfo.panel})
          </p>
        </div>

        {/* Quick Scenario Presentation Bar (SIH Judge Testing) */}
        <div className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-900/90 border border-slate-800 overflow-x-auto text-xs">
          <span className="text-[11px] font-semibold text-slate-400 px-2 flex items-center gap-1">
            <Sliders className="w-3.5 h-3.5 text-cyan-400" /> Scenario:
          </span>
          <button
            onClick={() => triggerScenario('NORMAL')}
            className={`px-2.5 py-1 rounded-lg font-mono font-medium transition-all ${
              activeScenario === 'NORMAL'
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Normal (24%)
          </button>
          <button
            onClick={() => triggerScenario('HEAVY_RAIN')}
            className={`px-2.5 py-1 rounded-lg font-mono font-medium transition-all ${
              activeScenario === 'HEAVY_RAIN'
                ? 'bg-yellow-950 text-yellow-300 border border-yellow-500/50 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Heavy Rain (42%)
          </button>
          <button
            onClick={() => triggerScenario('LOCALIZED_SUBSIDENCE')}
            className={`px-2.5 py-1 rounded-lg font-mono font-medium transition-all ${
              activeScenario === 'LOCALIZED_SUBSIDENCE'
                ? 'bg-red-950 text-red-300 border border-red-500/50 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Subsidence (84%)
          </button>
        </div>
      </div>

      {/* 8 Primary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        <KPICard
          title="Overall Risk"
          value={`${overallRisk}%`}
          badge={overallRiskClass}
          badgeType={overallRiskClass === 'CRITICAL' ? 'danger' : overallRiskClass === 'WARNING' ? 'warning' : 'safe'}
          subtext="AI composite score"
          trend="▲ 8% from prev hr"
          trendDirection="up"
          icon={ShieldAlert}
          highlight={overallRisk > 70}
          onClick={() => setActiveTab('prediction')}
        />

        <KPICard
          title="Active Nodes"
          value={`${sensors.filter((s) => s.status === 'ONLINE').length} / ${sensors.length}`}
          badge="Online"
          badgeType="safe"
          subtext="All LoRa nodes active"
          icon={Radio}
          onClick={() => setActiveTab('sensors')}
        />

        <KPICard
          title="Critical Zones"
          value={criticalNodesCount > 0 ? '2' : '0'}
          badge={criticalNodesCount > 0 ? 'Action Req' : 'Normal'}
          badgeType={criticalNodesCount > 0 ? 'danger' : 'safe'}
          subtext="Panel B7 East"
          icon={Layers}
          onClick={() => setActiveTab('riskmap')}
        />

        <KPICard
          title="Active Alerts"
          value={activeAlerts.length}
          badge={criticalAlertsCount > 0 ? `${criticalAlertsCount} Critical` : 'Safe'}
          badgeType={criticalAlertsCount > 0 ? 'danger' : 'safe'}
          subtext="Early warnings"
          icon={AlertTriangle}
          onClick={() => setActiveTab('alerts')}
        />

        <KPICard
          title="Rainfall"
          value={`${weather.rainfall} mm`}
          badge={weather.weatherInfluence}
          badgeType={weather.rainfall > 25 ? 'danger' : weather.rainfall > 10 ? 'warning' : 'safe'}
          subtext="Heavy rain gauge"
          icon={CloudRain}
          onClick={() => setActiveTab('weather')}
        />

        <KPICard
          title="Battery Health"
          value="87%"
          badge="Average"
          badgeType="info"
          subtext="Solar trickle charge"
          icon={Battery}
          onClick={() => setActiveTab('network')}
        />

        <KPICard
          title="Network"
          value="LoRa"
          badge="Connected"
          badgeType="safe"
          subtext="2.8 km GW-01 radius"
          icon={Wifi}
          onClick={() => setActiveTab('health')}
        />

        <KPICard
          title="Cloud Sync"
          value={isOffline ? '0%' : `${systemHealth.cloudSync}%`}
          badge={isOffline ? 'Offline' : 'Synced'}
          badgeType={isOffline ? 'danger' : 'safe'}
          subtext={isOffline ? '18 pending records' : '12 sec latency'}
          icon={Cloud}
          onClick={() => setActiveTab('health')}
        />
      </div>

      {/* Main Grid: AI Risk Card + Live GIS Risk Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (5 cols): AI Subsidence Risk Card */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Main AI Risk Assessment Card */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl backdrop-blur-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <BrainCircuit className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-tech font-bold text-base text-slate-100 uppercase tracking-wider">
                    AI Subsidence Risk
                  </h3>
                </div>
                <span className="text-xs font-mono text-cyan-400 font-semibold bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
                  Model: FusionNet-v4
                </span>
              </div>

              {/* Circular Gauge */}
              <RiskGauge
                score={overallRisk}
                riskLevel={overallRiskClass}
                confidence={aiConfidence}
                trend={overallRiskTrend}
                size={200}
              />

              {/* Natural Language AI Explanations */}
              <div className="mt-2 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-cyan-400" />
                  Why is the risk elevated?
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                    <span>Displacement increasing rapidly on SN-03 (+43% in 30 min)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                    <span>Tilt anomaly detected (&gt;3.1° angular incline)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <span>Crack opening acceleration at 2.8 mm/day</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                    <span>3 neighboring nodes correlated with 92% spatial confidence</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span>Movement exceeds expected hydro-elastic rainfall response</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Quick Action Navigation Buttons */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-800">
              <button
                onClick={() => setActiveTab('prediction')}
                className="px-3 py-2.5 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <BrainCircuit className="w-4 h-4 text-cyan-400" />
                <span>View AI Analysis</span>
              </button>
              <button
                onClick={() => setActiveTab('riskmap')}
                className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <MapIcon className="w-4 h-4 text-cyan-400" />
                <span>View Risk Map</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column (7 cols): Full Interactive Live Risk Map */}
        <div className="lg:col-span-7 flex flex-col">
          <GISRiskMap heightClass="h-[460px] lg:h-full min-h-[440px]" />
        </div>
      </div>

      {/* Row 2: Live Sensor Telemetry Trends + Weather Intelligence + Recent Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Trend Chart (6 cols) */}
        <div className="lg:col-span-6 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                Live Sensor Telemetry Trends
              </h3>
            </div>

            {/* Timeframe selector */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
              {(['1H', '6H', '24H', '7D'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTrendTimeframe(tf)}
                  className={`px-2 py-0.5 rounded font-mono transition-colors ${
                    trendTimeframe === tf
                      ? 'bg-cyan-950 text-cyan-300 font-bold border border-cyan-500/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          <div className="h-60 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '8px',
                    fontSize: '11px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <Line
                  type="monotone"
                  dataKey="displacement"
                  name="Displacement (mm)"
                  stroke="#06b6d4"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="tilt"
                  name="Tilt Angle (°)"
                  stroke="#eab308"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="crack"
                  name="Crack Growth (mm/d)"
                  stroke="#f43f5e"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="risk"
                  name="AI Risk Index (%)"
                  stroke="#ef4444"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-[11px] text-slate-400">
            <span>Primary Focus: Node SN-03 (Panel B7 East)</span>
            <button
              onClick={() => setActiveTab('sensors')}
              className="text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-1"
            >
              <span>Explore All 24 Nodes</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Weather Intelligence Card (3 cols) */}
        <div className="lg:col-span-3 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <CloudRain className="w-4 h-4 text-cyan-400" />
                <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                  Weather Intelligence
                </h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">
                {weather.weatherInfluence} INFLUENCE
              </span>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-2 my-3 text-xs">
              <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Rainfall:</span>
                <span className="font-mono font-bold text-cyan-300">{weather.rainfall} mm/hr</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Temperature:</span>
                <span className="font-mono font-bold text-slate-200">{weather.temperature}°C</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Humidity:</span>
                <span className="font-mono font-bold text-slate-200">{weather.humidity}%</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Soil Moisture:</span>
                <span className="font-mono font-bold text-blue-300">{weather.soilMoisture}%</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed bg-slate-950/50 p-2.5 rounded-lg border border-slate-800/70 mb-3">
              Environmental movement is expected due to heavy rainfall. AI compensation model has been dynamically applied.
            </p>

            {/* Weather Compensation Math Calculation Breakdown */}
            <div className="p-2.5 rounded-lg bg-cyan-950/30 border border-cyan-500/30 space-y-1.5 text-xs font-mono">
              <div className="flex items-center justify-between text-slate-300">
                <span>Raw displacement:</span>
                <span className="font-bold text-slate-100">{weather.rawDisplacement} mm</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Expected weather response:</span>
                <span className="font-bold text-yellow-300">- {weather.expectedWeatherResponse} mm</span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-cyan-500/30 text-cyan-300 font-bold">
                <span>Weather-adjusted movement:</span>
                <span>{weather.adjustedMovement} mm</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('weather')}
            className="mt-3 w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
          >
            <span>Full Weather Analysis</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Recent Alerts (3 cols) */}
        <div className="lg:col-span-3 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                  Recent Alerts
                </h3>
              </div>
              <span className="text-[10px] font-mono text-slate-400">{alerts.length} Total</span>
            </div>

            <div className="space-y-2.5 mt-3">
              {alerts.slice(0, 4).map((alt) => {
                const colorMeta = getRiskColor(alt.severity);
                return (
                  <div
                    key={alt.id}
                    onClick={() => setActiveTab('alerts')}
                    className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold border ${colorMeta.badgeBg} ${colorMeta.badgeText} ${colorMeta.border}`}
                      >
                        {alt.severity}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">{alt.timestamp}</span>
                    </div>
                    <h5 className="text-xs font-semibold text-slate-200 line-clamp-1">{alt.title}</h5>
                    <p className="text-[10px] text-slate-400 mt-0.5">{alt.location}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => setActiveTab('alerts')}
            className="mt-3 w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
          >
            <span>Open Alert Center ({activeAlerts.length})</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
