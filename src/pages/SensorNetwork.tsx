import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Radio,
  Cpu,
  Battery,
  Wifi,
  Sun,
  Activity,
  Layers,
  Zap,
  CheckCircle2,
  DollarSign,
  ShieldCheck,
  Server,
  HardDrive,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

export const SensorNetwork: React.FC = () => {
  const { sensors, systemHealth, setActiveTab } = useApp();

  const hardwareSpecs = [
    { component: 'Microcontroller Unit (MCU)', part: 'ESP32-WROOM-32 (Dual Core 240MHz, Ultra-Low Power Deep Sleep)', cost: '₹380' },
    { component: 'Long-Range Transceiver', part: 'Semtech SX1276 LoRa (868 MHz / 915 MHz ISM Band, +20dBm PA)', cost: '₹420' },
    { component: 'Tilt & Vibration Inclinometer', part: 'MPU-6050 (6-Axis IMU with onboard Digital Motion Processor DMP)', cost: '₹190' },
    { component: 'Displacement / Extensometer', part: 'High-Precision Linear Potentiometric / LVDT Wire-Draw Sensor (0.01mm)', cost: '₹340' },
    { component: 'Strata Crack Gauge', part: 'Resistive Surface Strain Gauge & Optical Crack Sensor Bridge', cost: '₹160' },
    { component: 'Environmental Weather Unit', part: 'Bosch BME280 (Temperature, Humidity, Barometric Pressure)', cost: '₹140' },
    { component: 'Autonomous Power Unit', part: '3.7V 3200mAh LiFePO4 Battery + 2W Monocrystalline Solar Panel + MPPT', cost: '₹220' },
  ];

  // Signal distribution data
  const signalData = sensors.map((s) => ({
    name: s.id,
    signal: Math.abs(s.signal),
    rawSignal: s.signal,
    battery: s.battery,
  }));

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold font-tech text-slate-100 tracking-wide">
              Sensor Hardware & LoRa Network Topology
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              LOW COST &bull; SOLAR POWERED
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Ruggedized edge sensor node architecture, LoRaWAN star topology, and ultra-low BOM economics
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-500/30">
          <DollarSign className="w-4 h-4" />
          <span>BOM Cost: ₹1,850 (~$22 USD) per Node</span>
        </div>
      </div>

      {/* Gateway Status Banner */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center">
            <Server className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-mono">Gateway ID: GW-01</span>
            <h3 className="text-base font-bold text-slate-100 font-tech">LoRa Edge Concentrator</h3>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Operational
            </span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] text-slate-500 block">Connected Nodes</span>
          <span className="text-xl font-bold font-tech text-slate-100">24 / 24 Nodes</span>
          <span className="text-[10px] text-cyan-400 font-mono">100% Packet Delivery</span>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] text-slate-500 block">RF Frequency & Bandwidth</span>
          <span className="text-xl font-bold font-tech text-slate-100">868.1 MHz</span>
          <span className="text-[10px] text-slate-400 font-mono">SF7 / BW 125 kHz / CR 4/5</span>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] text-slate-500 block">Receiver Sensitivity</span>
          <span className="text-xl font-bold font-tech text-slate-100">-112 dBm</span>
          <span className="text-[10px] text-emerald-400 font-mono">2.8 km Coverage Radius</span>
        </div>
      </div>

      {/* Bill of Materials (BOM) Table & Economics */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <h3 className="font-tech font-bold text-base text-slate-100 uppercase tracking-wider flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              Low-Cost Hardware Component Breakdown (SIH26025 Compliance)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Production-grade industrial components selected for maximum durability and minimal deployment cost
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-400 font-mono">Total 24-Node Network:</span>
            <span className="text-base font-bold font-tech text-cyan-300 ml-1.5">₹44,400</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 uppercase font-mono text-[11px] border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Component Subsystem</th>
                <th className="py-3 px-4">Hardware Specification & Role</th>
                <th className="py-3 px-4 text-right">Unit Cost (INR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {hardwareSpecs.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-800/30">
                  <td className="py-3 px-4 font-semibold text-slate-200">{item.component}</td>
                  <td className="py-3 px-4 font-mono text-slate-400">{item.part}</td>
                  <td className="py-3 px-4 font-mono font-bold text-cyan-300 text-right">{item.cost}</td>
                </tr>
              ))}
              <tr className="bg-cyan-950/20 font-bold border-t border-cyan-500/40">
                <td className="py-3 px-4 text-cyan-300" colSpan={2}>
                  Total Bill of Materials (BOM) per Edge Node
                </td>
                <td className="py-3 px-4 font-mono text-cyan-300 text-right text-sm">₹1,850 (~$22 USD)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* LoRa Signal Strength (RSSI) Distribution Graph across all 24 Nodes */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Wifi className="w-4 h-4 text-cyan-400" />
            <h3 className="font-tech font-bold text-base text-slate-100 uppercase tracking-wider">
              LoRa RSSI Signal Strength Distribution Across 24 Nodes
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">Threshold: &gt; -95 dBm (Robust)</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={signalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} domain={[40, 100]} tickLine={false} label={{ value: '|RSSI| (-dBm)', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 10 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '8px',
                  fontSize: '11px',
                }}
                formatter={(val: number) => [`-${val} dBm`, 'Signal Strength']}
              />
              <Bar dataKey="signal" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
          <span>Average RSSI: -69.4 dBm (Excellent Signal to Noise Ratio)</span>
          <button
            onClick={() => setActiveTab('sensors')}
            className="text-cyan-400 hover:text-cyan-300 font-semibold"
          >
            Inspect Node Telemetry →
          </button>
        </div>
      </div>
    </div>
  );
};
