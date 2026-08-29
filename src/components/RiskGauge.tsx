import React from 'react';
import { RiskLevel } from '../types';
import { getRiskColor } from '../utils/riskCalculation';
import { TrendingUp, TrendingDown, Minus, ShieldAlert } from 'lucide-react';

interface RiskGaugeProps {
  score: number;
  riskLevel: RiskLevel;
  confidence?: number;
  trend?: 'Increasing' | 'Stable' | 'Decreasing';
  size?: number;
}

export const RiskGauge: React.FC<RiskGaugeProps> = ({
  score,
  riskLevel,
  confidence = 91,
  trend = 'Increasing',
  size = 180,
}) => {
  const riskMeta = getRiskColor(riskLevel);

  // SVG Circular Math
  const strokeWidth = 12;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  // Make gauge 240 degrees arc for tachometer feel
  const arcLength = circumference * 0.75;
  const strokeDashoffset = arcLength - (score / 100) * arcLength;

  return (
    <div className="flex flex-col items-center justify-center p-3 relative">
      <div className="relative" style={{ width: size, height: size * 0.85 }}>
        <svg
          className="w-full h-full transform -rotate-135"
          viewBox={`0 0 ${size} ${size}`}
        >
          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#1e293b"
            strokeWidth={strokeWidth}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeLinecap="round"
          />

          {/* Progress Indicator */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={riskMeta.fill}
            strokeWidth={strokeWidth}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center -mt-2">
          <div className="flex items-baseline">
            <span className="text-4xl font-bold font-tech text-slate-100 tracking-tight">
              {score}
            </span>
            <span className="text-sm font-semibold text-slate-400 ml-0.5">%</span>
          </div>

          <div
            className={`mt-1 text-[11px] font-mono font-bold px-2 py-0.5 rounded border ${riskMeta.badgeBg} ${riskMeta.badgeText} ${riskMeta.border}`}
          >
            {riskLevel} RISK
          </div>
        </div>
      </div>

      {/* Meta stats below gauge */}
      <div className="w-full grid grid-cols-2 gap-2 mt-1 pt-2 border-t border-slate-800/80 text-[11px]">
        <div className="flex flex-col items-center justify-center p-1.5 rounded-lg bg-slate-950/50 border border-slate-800/70">
          <span className="text-slate-500 text-[10px]">AI Confidence</span>
          <span className="font-mono font-semibold text-cyan-300">{confidence}%</span>
        </div>
        <div className="flex flex-col items-center justify-center p-1.5 rounded-lg bg-slate-950/50 border border-slate-800/70">
          <span className="text-slate-500 text-[10px]">Risk Trend</span>
          <div className="flex items-center gap-1 font-mono font-semibold">
            {trend === 'Increasing' ? (
              <span className="text-red-400 flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" /> Rise
              </span>
            ) : trend === 'Decreasing' ? (
              <span className="text-emerald-400 flex items-center">
                <TrendingDown className="w-3 h-3 mr-0.5" /> Down
              </span>
            ) : (
              <span className="text-yellow-400 flex items-center">
                <Minus className="w-3 h-3 mr-0.5" /> Stable
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
