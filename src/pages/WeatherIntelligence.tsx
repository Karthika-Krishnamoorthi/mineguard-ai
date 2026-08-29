import React from 'react';
import { useApp } from '../context/AppContext';
import { WEATHER_TREND_DATA } from '../data/mockData';
import {
  CloudRain,
  Thermometer,
  Droplets,
  Wind,
  Compass,
  BrainCircuit,
  TrendingUp,
  ShieldCheck,
  Zap,
  ArrowRight,
  Info,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';

export const WeatherIntelligence: React.FC = () => {
  const { weather, setActiveTab } = useApp();

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold font-tech text-slate-100 tracking-wide">
              Weather Intelligence & Environmental Compensation
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              HYDRO-ELASTIC FILTERING
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Separating natural rain-induced soil swelling from genuine deep mining strata subsidence
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 bg-cyan-950/60 px-3 py-1.5 rounded-xl border border-cyan-500/30">
          <BrainCircuit className="w-4 h-4 text-cyan-400" />
          <span>Weather Compensation: Active ({weather.compensationPercentage}%)</span>
        </div>
      </div>

      {/* Primary 5 Weather Metrics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Rainfall</span>
            <CloudRain className="w-4 h-4 text-blue-400" />
          </div>
          <div className="mt-3">
            <span className="text-2xl font-bold font-tech text-blue-300">{weather.rainfall}</span>
            <span className="text-xs text-slate-400 ml-1">mm/hr</span>
          </div>
          <span className="text-[10px] text-blue-400 font-mono mt-1">Intensity: Heavy</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Temperature</span>
            <Thermometer className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-3">
            <span className="text-2xl font-bold font-tech text-amber-300">{weather.temperature}</span>
            <span className="text-xs text-slate-400 ml-1">°C</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono mt-1">Surface ambient</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Humidity</span>
            <Droplets className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="mt-3">
            <span className="text-2xl font-bold font-tech text-cyan-300">{weather.humidity}</span>
            <span className="text-xs text-slate-400 ml-1">%</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono mt-1">Relative humidity</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Soil Moisture</span>
            <Droplets className="w-4 h-4 text-blue-400" />
          </div>
          <div className="mt-3">
            <span className="text-2xl font-bold font-tech text-blue-300">{weather.soilMoisture}</span>
            <span className="text-xs text-slate-400 ml-1">%</span>
          </div>
          <span className="text-[10px] text-blue-400 font-mono mt-1">Pore pressure high</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Weather Influence</span>
            <Zap className="w-4 h-4 text-yellow-400" />
          </div>
          <div className="mt-3">
            <span className="text-2xl font-bold font-tech text-yellow-300">{weather.weatherInfluence}</span>
          </div>
          <span className="text-[10px] text-yellow-400 font-mono mt-1">AI auto-damped</span>
        </div>
      </div>

      {/* Dual Chart: Weather Rainfall vs Ground Displacement */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <h3 className="font-tech font-bold text-base text-slate-100 uppercase tracking-wider flex items-center gap-2">
              <CloudRain className="w-4 h-4 text-cyan-400" />
              Precipitation vs. Ground Displacement Correlation
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Comparing raw strain displacement against environmental hydro-elastic expansion curves
            </p>
          </div>

          <span className="text-xs text-slate-400 font-mono">Last 18 Hours Recording</span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={WEATHER_TREND_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis yAxisId="left" stroke="#38bdf8" fontSize={11} tickLine={false} label={{ value: 'Displacement (mm)', angle: -90, position: 'insideLeft', fill: '#38bdf8', fontSize: 10 }} />
              <YAxis yAxisId="right" orientation="right" stroke="#60a5fa" fontSize={11} tickLine={false} label={{ value: 'Rainfall (mm/hr)', angle: 90, position: 'insideRight', fill: '#60a5fa', fontSize: 10 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '8px',
                  fontSize: '11px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Bar
                yAxisId="right"
                dataKey="rainfall"
                name="Rainfall Intensity (mm/hr)"
                fill="#3b82f6"
                opacity={0.35}
                radius={[4, 4, 0, 0]}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="displacement"
                name="Raw Ground Displacement (mm)"
                stroke="#06b6d4"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="weatherExpected"
                name="Expected Hydro-Elastic Response (mm)"
                stroke="#eab308"
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2: Mathematical Weather Compensation Breakdown + AI Interpretation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weather Compensation Math Box (5 cols) */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-cyan-400" />
                <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                  Mathematical Weather Compensation
                </h3>
              </div>
              <span className="text-xs font-mono text-cyan-400">Formula ΔD_net</span>
            </div>

            <div className="my-4 space-y-3">
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Raw Measured Displacement:</span>
                <span className="font-mono font-bold text-base text-slate-100">{weather.rawDisplacement} mm</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Expected Weather Response:</span>
                <span className="font-mono font-bold text-base text-yellow-400">- {weather.expectedWeatherResponse} mm</span>
              </div>

              <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-500/40 flex items-center justify-between text-xs">
                <div>
                  <span className="text-cyan-300 font-bold block">Weather-Adjusted Net Movement:</span>
                  <span className="text-[10px] text-slate-400 font-mono">True strata deformation</span>
                </div>
                <span className="font-mono font-bold text-xl text-cyan-300">{weather.adjustedMovement} mm</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/50 border border-slate-800/80 text-[11px] text-slate-400 font-mono">
              Compensation Factor: <strong className="text-slate-200">{weather.compensationPercentage}%</strong> of surface strain attributed to hydrological soil pore expansion.
            </div>
          </div>

          <button
            onClick={() => setActiveTab('prediction')}
            className="mt-4 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>Proceed to AI Subsidence Prediction</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* AI Interpretation Card (7 cols) */}
        <div className="lg:col-span-7 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <h3 className="font-tech font-bold text-sm text-slate-100 uppercase tracking-wider">
                  AI Model Interpretation
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">Real-Time Evaluation</span>
            </div>

            <div className="my-4 p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
              <p className="text-xs text-slate-200 leading-relaxed">
                Heavy rainfall is contributing to increased ground movement. However, movement in three adjacent sensor nodes (<strong className="text-cyan-300">SN-03, SN-04, SN-05</strong>) exceeds the expected weather response by <strong className="text-red-400">+{weather.adjustedMovement} mm</strong>.
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                AI confidence in a genuine subsidence pattern is increasing because the spatio-temporal cluster deformation remains synchronous even after compensating for the 18.4 mm/hr precipitation load.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-200 block">False Alarm Rejection</span>
                  <span className="text-[11px] text-slate-400">Filters weather-only expansion</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-200 block">Cluster Verification</span>
                  <span className="text-[11px] text-slate-400">Multi-node correlation required</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400">Sensors Monitored: 24/24 Online</span>
            <button
              onClick={() => setActiveTab('riskmap')}
              className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-colors"
            >
              Inspect Risk Map →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
