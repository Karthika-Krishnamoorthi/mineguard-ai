import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MULTI_HORIZON_PREDICTION, PREDICTION_TIMELINE_DATA } from '../data/mockData';
import { getRiskColor } from '../utils/riskCalculation';
import {
  BrainCircuit,
  TrendingUp,
  Clock,
  Sparkles,
  Zap,
  Activity,
  Layers,
  ArrowRight,
  ShieldAlert,
  Info,
  CheckCircle2,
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
  Area,
  ComposedChart,
} from 'recharts';

export const AIPrediction: React.FC = () => {
  const { overallRisk, overallRiskClass, aiConfidence, overallRiskTrend, setActiveTab, weather } = useApp();
  const [selectedHorizon, setSelectedHorizon] = useState('30 min');

  const riskMeta = getRiskColor(overallRiskClass);

  const activeHorizonData =
    MULTI_HORIZON_PREDICTION.find((h) => h.horizon === selectedHorizon) || MULTI_HORIZON_PREDICTION[1];

  const aiFactorContributions = [
    { name: 'Displacement Trend', percentage: 31, description: 'Rapid velocity change across Panel B7 East', color: 'bg-cyan-500' },
    { name: 'Tilt Anomaly', percentage: 24, description: 'Angular incline exceeding 2.5° threshold', color: 'bg-yellow-500' },
    { name: 'Crack Growth Rate', percentage: 18, description: 'Extensometer opening at 2.8 mm/day', color: 'bg-rose-500' },
    { name: 'Neighbour Correlation', percentage: 15, description: '3 adjacent nodes showing synchronized displacement', color: 'bg-blue-500' },
    { name: 'Weather Influence', percentage: 12, description: 'Hydro-elastic response filtered from raw strain', color: 'bg-emerald-500' },
    { name: 'Historical Deviation', percentage: 9, description: 'Departure from 6-month seasonal baseline model', color: 'bg-purple-500' },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold font-tech text-slate-100 tracking-wide">
              AI Subsidence Prediction
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              TEMPORAL & SPATIAL FUSION
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Predictive forecasting of underground strata movement and potential surface subsidence patterns
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Inference Engine: Spatio-Temporal Graph CNN + LSTM</span>
        </div>
      </div>

      {/* Top Banner: Large Risk Score & Multi-Horizon Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Current Risk Snapshot (4 cols) */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Current Subsidence Risk
              </span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold border ${riskMeta.badgeBg} ${riskMeta.badgeText} ${riskMeta.border}`}
              >
                {overallRiskClass}
              </span>
            </div>

            <div className="my-5 flex items-baseline gap-3">
              <span className="text-5xl font-bold font-tech text-slate-100 tracking-tight">
                {overallRisk}%
              </span>
              <div>
                <span className={`text-sm font-mono font-bold ${riskMeta.text} block`}>
                  {overallRiskClass} RISK
                </span>
                <span className="text-xs text-slate-400">AI Confidence: {aiConfidence}%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs">
              <div>
                <span className="text-slate-500 text-[10px] block">Projected (30m):</span>
                <span className="font-mono font-bold text-red-400">{activeHorizonData.projectedRisk}% Risk</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Trend Vector:</span>
                <span className="font-mono font-bold text-cyan-300 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> Increasing
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-400">Target Seam:</span>
            <span className="font-mono font-semibold text-slate-200">Panel B7 East (Seam IV)</span>
          </div>
        </div>

        {/* Multi-Horizon Cards (8 cols) */}
        <div className="lg:col-span-8 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                  Prediction Horizons & Risk Projections
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">Select Forecast Window</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 my-4">
              {MULTI_HORIZON_PREDICTION.map((hz) => {
                const isSelected = selectedHorizon === hz.horizon;
                return (
                  <div
                    key={hz.horizon}
                    onClick={() => setSelectedHorizon(hz.horizon)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-cyan-950/60 border-cyan-500/50 shadow-lg text-cyan-200 ring-1 ring-cyan-500/40'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <span className="text-[11px] font-mono text-slate-400 block">{hz.horizon}</span>
                    <span className="text-xl font-bold font-tech text-red-400 block mt-1">
                      {hz.projectedRisk}%
                    </span>
                    <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400 font-mono border-t border-slate-800/80 pt-1">
                      <span>Conf: {hz.confidence}%</span>
                    </div>
                    <span className="text-[9px] text-amber-300 font-mono block mt-0.5">
                      {hz.movementExpected}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="text-slate-300">
              Selected forecast horizon: <strong className="text-cyan-300">{selectedHorizon}</strong> &bull; Projected risk increases to <strong className="text-red-400">{activeHorizonData.projectedRisk}%</strong>
            </span>
            <button
              onClick={() => setActiveTab('reports')}
              className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 shrink-0"
            >
              <span>Export Prediction Report</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Prediction Graph: Historical + Forecast Regions */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <h3 className="font-tech font-bold text-base text-slate-100 uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              Spatio-Temporal Ground Movement Prediction
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Historical observations (-6h to Now) joined with forward neural projections (+15m to +24h)
            </p>
          </div>

          {/* Legend indicator */}
          <div className="flex items-center gap-3 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-cyan-400" />
              <span className="text-slate-300">Observed History</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-red-400 border-b border-dashed" />
              <span className="text-red-300">Predicted Forecast</span>
            </div>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={PREDICTION_TIMELINE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '8px',
                  fontSize: '11px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              {/* Historical Curve */}
              <Line
                type="monotone"
                dataKey="historical"
                name="Historical Risk (%)"
                stroke="#06b6d4"
                strokeWidth={3}
                dot={{ r: 4, fill: '#06b6d4' }}
              />
              {/* Forecast Curve */}
              <Line
                type="monotone"
                dataKey="forecast"
                name="Predicted Risk Forecast (%)"
                stroke="#ef4444"
                strokeWidth={3}
                strokeDasharray="5 5"
                dot={{ r: 4, fill: '#ef4444' }}
              />
              {/* Confidence Band Bounds */}
              <Area
                type="monotone"
                dataKey="upper"
                name="Upper 95% Confidence Bound"
                stroke="#f87171"
                strokeWidth={1}
                strokeDasharray="2 2"
                fill="none"
              />
              <Area
                type="monotone"
                dataKey="lower"
                name="Lower 95% Confidence Bound"
                stroke="#60a5fa"
                strokeWidth={1}
                strokeDasharray="2 2"
                fill="none"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 3: AI Factors Contribution Bars + Natural Language Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Factor Breakdown (6 cols) */}
        <div className="lg:col-span-6 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                Multi-Sensor Fusion Factor Weights
              </h3>
            </div>
            <span className="text-xs text-cyan-400 font-mono">100% Normalized</span>
          </div>

          <div className="space-y-3.5">
            {aiFactorContributions.map((factor) => (
              <div key={factor.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">{factor.name}</span>
                  <span className="font-mono font-bold text-slate-100">{factor.percentage}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-950 overflow-hidden border border-slate-800">
                  <div
                    className={`h-full ${factor.color} rounded-full transition-all duration-500`}
                    style={{ width: `${factor.percentage * 2.5}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-400">{factor.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Natural Language Explanation Card (6 cols) */}
        <div className="lg:col-span-6 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-cyan-400" />
                <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                  Why did the risk increase?
                </h3>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-red-500/20 text-red-400 font-mono font-bold border border-red-500/30">
                CRITICAL ANOMALY
              </span>
            </div>

            <div className="my-4 p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-3">
              <p className="text-xs text-slate-200 leading-relaxed">
                Multiple nearby sensors (<strong className="text-cyan-300">SN-03, SN-04, SN-05</strong>) are showing synchronized displacement and tilt increases. Crack growth is also above the learned baseline model for Seam IV.
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Although rainfall intensity is elevated (<strong className="text-yellow-300">{weather.rainfall} mm/hr</strong>), the observed deformation amplitude of <strong className="text-red-400">{weather.rawDisplacement} mm</strong> exceeds the maximum expected hydro-elastic ground response of <strong className="text-slate-400">{weather.expectedWeatherResponse} mm</strong> by <strong>+{weather.adjustedMovement} mm</strong>.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-200">
              <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>
                <strong>Early Warning Recommendation:</strong> Initiate immediate strata control inspection of Panel B7 East support props and review surface cracks along line B7-C1.
              </span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => setActiveTab('riskmap')}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <span>View Affected Nodes on Map</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <span>Generate Full Report</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
