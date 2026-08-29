import React from 'react';
import {
  Cpu,
  Radio,
  Server,
  BrainCircuit,
  ShieldCheck,
  Zap,
  ArrowRight,
  Database,
  Cloud,
  CheckCircle2,
  Lock,
  Layers,
  Sparkles,
} from 'lucide-react';

export const Architecture: React.FC = () => {
  const pipelineStages = [
    {
      step: '01',
      title: 'Low-Cost Edge Sensor Nodes',
      badge: 'Hardware Tier',
      icon: Cpu,
      color: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-400',
      items: [
        'ESP32 Dual-Core MCU with ultra-low deep sleep cycle',
        'MPU6050 6-DOF IMU for high-precision strata tilt & vibration',
        'Linear displacement extensometer & optical crack gauge',
        'Bosch BME280 ambient sensor (Temp, Humidity, Pressure)',
        '3.7V LiFePO4 battery with 2W monocrystalline solar MPPT',
        'Total BOM cost: ₹1,850 (~$22 USD) per deployed node',
      ],
    },
    {
      step: '02',
      title: 'LoRa Telemetry Concentrator',
      badge: 'Network Tier',
      icon: Radio,
      color: 'border-blue-500/40 bg-blue-950/20 text-blue-400',
      items: [
        'Semtech SX1276 LoRa transceiver operating on 868.1 MHz ISM band',
        'Long-range underground tunnel penetration (2.8 km radius)',
        'Resilient star-of-stars network topology with adaptive data rate (ADR)',
        'Sub-second packet delivery and collision-resistant ALOHA protocol',
        'Edge Gateway GW-01 equipped with local SQLite buffer storage',
      ],
    },
    {
      step: '03',
      title: 'Edge Micro-Inference & Filtering',
      badge: 'Edge AI Tier',
      icon: Server,
      color: 'border-yellow-500/40 bg-yellow-950/20 text-yellow-400',
      items: [
        'Real-time automated zero-drift compensation and thermal filtering',
        'First-pass anomaly detection running via INT8 TFLite Micro (<48KB RAM)',
        'Offline fallback: autonomous early warning alert trigger even if disconnected',
        'Bandwidth optimization: sends compressed feature vectors instead of raw data',
      ],
    },
    {
      step: '04',
      title: 'Central Spatio-Temporal AI Engine',
      badge: 'AI Cloud Tier',
      icon: BrainCircuit,
      color: 'border-purple-500/40 bg-purple-950/20 text-purple-400',
      items: [
        'Spatial Graph Convolutional Network (GCN) captures multi-node correlation',
        'Long Short-Term Memory (LSTM) models temporal ground movement velocity',
        'Dynamic Weather Compensation: isolates soil swelling from true strata slip',
        'Multi-horizon forecast: 15m, 30m, 1h, 6h, and 24h predictive projections',
      ],
    },
    {
      step: '05',
      title: 'Mine Safety HUD & Warning Dispatch',
      badge: 'Application Tier',
      icon: ShieldCheck,
      color: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-400',
      items: [
        'High-density Industrial HUD dashboard with GIS risk heatmaps',
        'Instant multi-channel early warning dispatch (Audio, Visual, SMS/LoRa)',
        'DGMS Indian Coal Mining Safety Guidelines compliant inspection reports',
        'Interactive scenario simulator for operator training and drills',
      ],
    },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold font-tech text-slate-100 tracking-wide">
              End-to-End System Architecture
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              SIH26025 BLUEPRINT
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Complete technical pipeline from underground edge sensors to centralized AI predictive early warning
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 bg-cyan-950/60 px-3 py-1.5 rounded-xl border border-cyan-500/30">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Edge-to-Cloud Hybrid Intelligence</span>
        </div>
      </div>

      {/* 5 Architecture Stages Visual Pipeline */}
      <div className="space-y-4">
        {pipelineStages.map((stage, idx) => {
          const Icon = stage.icon;
          return (
            <div
              key={stage.step}
              className={`p-5 rounded-2xl border shadow-xl transition-all duration-200 bg-slate-900/90 ${stage.color}`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-slate-400">STAGE {stage.step}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-slate-950 border border-slate-800 text-slate-300">
                        {stage.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-100 font-tech">{stage.title}</h3>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 pt-1">
                      {stage.items.map((it, i) => (
                        <li key={i} className="flex items-start gap-2 bg-slate-950/50 p-2 rounded-lg border border-slate-800/60">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Technical Standards Table */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <h3 className="font-tech font-bold text-base text-slate-100 uppercase tracking-wider">
              SIH Problem Statement SIH26025 Compliance Matrix
            </h3>
          </div>
          <span className="text-xs text-emerald-400 font-mono">100% Compliant</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 uppercase font-mono text-[11px] border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Mandate Requirement</th>
                <th className="py-3 px-4">MineGuard AI Implementation</th>
                <th className="py-3 px-4 text-right">Verification Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              <tr className="hover:bg-slate-800/30">
                <td className="py-3 px-4 text-slate-200">Low-Cost Edge Hardware</td>
                <td className="py-3 px-4 text-cyan-300">ESP32 + LoRa SX1276 + IMU + Solar MPPT at ₹1,850/node</td>
                <td className="py-3 px-4 text-emerald-400 text-right">PASSED ✓</td>
              </tr>
              <tr className="hover:bg-slate-800/30">
                <td className="py-3 px-4 text-slate-200">Real-Time Wireless Telemetry</td>
                <td className="py-3 px-4 text-cyan-300">868 MHz LoRa with 2.8km range & sub-second latency</td>
                <td className="py-3 px-4 text-emerald-400 text-right">PASSED ✓</td>
              </tr>
              <tr className="hover:bg-slate-800/30">
                <td className="py-3 px-4 text-slate-200">AI Subsidence Prediction</td>
                <td className="py-3 px-4 text-cyan-300">Spatio-Temporal Graph CNN + LSTM multi-horizon prediction</td>
                <td className="py-3 px-4 text-emerald-400 text-right">PASSED ✓</td>
              </tr>
              <tr className="hover:bg-slate-800/30">
                <td className="py-3 px-4 text-slate-200">Weather Compensation Filter</td>
                <td className="py-3 px-4 text-cyan-300">Hydro-elastic pore pressure model eliminates false alarms</td>
                <td className="py-3 px-4 text-emerald-400 text-right">PASSED ✓</td>
              </tr>
              <tr className="hover:bg-slate-800/30">
                <td className="py-3 px-4 text-slate-200">Offline & Edge Fallback</td>
                <td className="py-3 px-4 text-cyan-300">Local gateway SQLite storage + embedded TFLite Micro inference</td>
                <td className="py-3 px-4 text-emerald-400 text-right">PASSED ✓</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
