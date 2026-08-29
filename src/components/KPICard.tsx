import React from 'react';
import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  subtext: string;
  badge?: string;
  badgeType?: 'safe' | 'warning' | 'danger' | 'info' | 'neutral';
  icon: LucideIcon;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  highlight?: boolean;
  onClick?: () => void;
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  subtext,
  badge,
  badgeType = 'neutral',
  icon: Icon,
  trend,
  trendDirection = 'neutral',
  highlight = false,
  onClick,
}) => {
  let badgeClasses = 'bg-slate-800 text-slate-300 border-slate-700';
  let iconGlow = 'text-cyan-400 bg-cyan-950/40 border-cyan-500/30';
  let borderClass = 'border-slate-800/90';

  if (badgeType === 'danger') {
    badgeClasses = 'bg-red-500/20 text-red-400 border-red-500/40 glow-red';
    iconGlow = 'text-red-400 bg-red-950/40 border-red-500/30';
    borderClass = 'border-red-500/30';
  } else if (badgeType === 'warning') {
    badgeClasses = 'bg-amber-500/20 text-amber-400 border-amber-500/40 glow-orange';
    iconGlow = 'text-amber-400 bg-amber-950/40 border-amber-500/30';
    borderClass = 'border-amber-500/30';
  } else if (badgeType === 'safe') {
    badgeClasses = 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 glow-green';
    iconGlow = 'text-emerald-400 bg-emerald-950/40 border-emerald-500/30';
    borderClass = 'border-emerald-500/30';
  } else if (badgeType === 'info') {
    badgeClasses = 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 glow-cyan';
    iconGlow = 'text-cyan-400 bg-cyan-950/40 border-cyan-500/30';
    borderClass = 'border-cyan-500/30';
  }

  return (
    <div
      onClick={onClick}
      className={`relative p-3.5 sm:p-4 rounded-xl bg-slate-900/80 border ${borderClass} shadow-md backdrop-blur-sm transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:border-slate-700 hover:bg-slate-900/95' : ''
      } ${highlight ? 'ring-1 ring-cyan-500/40' : ''}`}
    >
      <div className="flex items-start justify-between">
        <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase font-sans">
          {title}
        </span>
        <div className={`p-2 rounded-lg border ${iconGlow}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-bold font-tech text-slate-100 tracking-tight">
          {value}
        </span>
        {badge && (
          <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold border ${badgeClasses}`}>
            {badge}
          </span>
        )}
      </div>

      <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
        <span className="truncate">{subtext}</span>
        {trend && (
          <span
            className={`font-mono text-[10px] shrink-0 font-medium ${
              trendDirection === 'up'
                ? 'text-red-400'
                : trendDirection === 'down'
                ? 'text-emerald-400'
                : 'text-slate-400'
            }`}
          >
            {trend}
          </span>
        )}
      </div>
    </div>
  );
};
