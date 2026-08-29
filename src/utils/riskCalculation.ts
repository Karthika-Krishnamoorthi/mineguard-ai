import { RiskLevel, SensorNode, WeatherData } from '../types';

export interface AIWeights {
  displacementWeight: number;
  tiltWeight: number;
  crackWeight: number;
  vibrationWeight: number;
  weatherWeight: number;
  neighbourCorrelationWeight: number;
}

export const DEFAULT_AI_WEIGHTS: AIWeights = {
  displacementWeight: 0.31,
  tiltWeight: 0.24,
  crackWeight: 0.18,
  neighbourCorrelationWeight: 0.15,
  weatherWeight: 0.12,
  vibrationWeight: 0.08,
};

export function classifyRisk(score: number): RiskLevel {
  if (score <= 30) return 'SAFE';
  if (score <= 50) return 'MONITOR';
  if (score <= 70) return 'WARNING';
  return 'CRITICAL';
}

export function getRiskColor(risk: RiskLevel): {
  badgeBg: string;
  badgeText: string;
  border: string;
  text: string;
  glow: string;
  fill: string;
} {
  switch (risk) {
    case 'SAFE':
      return {
        badgeBg: 'bg-emerald-500/15',
        badgeText: 'text-emerald-400',
        border: 'border-emerald-500/40',
        text: 'text-emerald-400',
        glow: 'glow-green',
        fill: '#10b981',
      };
    case 'MONITOR':
      return {
        badgeBg: 'bg-yellow-500/15',
        badgeText: 'text-yellow-400',
        border: 'border-yellow-500/40',
        text: 'text-yellow-400',
        glow: 'glow-yellow',
        fill: '#eab308',
      };
    case 'WARNING':
      return {
        badgeBg: 'bg-amber-500/15',
        badgeText: 'text-amber-400',
        border: 'border-amber-500/40',
        text: 'text-amber-400',
        glow: 'glow-orange',
        fill: '#f97316',
      };
    case 'CRITICAL':
      return {
        badgeBg: 'bg-red-500/15',
        badgeText: 'text-red-400',
        border: 'border-red-500/50',
        text: 'text-red-400',
        glow: 'glow-red',
        fill: '#ef4444',
      };
  }
}

/**
 * Calculates node risk score with environmental compensation and neighbor correlation
 */
export function calculateNodeRisk(
  node: Pick<SensorNode, 'displacement' | 'tilt' | 'crack' | 'vibration'>,
  weather: WeatherData,
  weights: AIWeights = DEFAULT_AI_WEIGHTS,
  correlatedNeighborCount: number = 0
): number {
  // Normalize parameters
  // Displacement: 0 to 15mm scale
  const dispNorm = Math.min(100, (node.displacement / 15) * 100);
  // Tilt: 0 to 4.0 degrees scale
  const tiltNorm = Math.min(100, (node.tilt / 4.0) * 100);
  // Crack: 0 to 3.5 mm/day scale
  const crackNorm = Math.min(100, (node.crack / 3.5) * 100);
  // Vibration: 0 to 1.0 g
  const vibNorm = Math.min(100, (node.vibration / 1.0) * 100);
  // Neighbor correlation boost
  const neighborBoost = Math.min(100, correlatedNeighborCount * 33);
  
  // Weather response subtraction (compensating for natural rainfall expansion)
  const weatherDampingFactor = weather.weatherInfluence === 'HIGH' ? 0.82 : 0.95;

  const rawScore = 
    dispNorm * weights.displacementWeight +
    tiltNorm * weights.tiltWeight +
    crackNorm * weights.crackWeight +
    vibNorm * weights.vibrationWeight +
    neighborBoost * weights.neighbourCorrelationWeight;

  const adjustedScore = Math.round(Math.min(99, Math.max(12, rawScore * weatherDampingFactor)));
  return adjustedScore;
}

export function calculateRiskScore(
  displacement: number,
  tilt: number,
  vibration: number,
  crack: number,
  rainfall: number,
  includeCorrelation: boolean = true
): { score: number; level: RiskLevel } {
  const dispNorm = Math.min(100, (displacement / 15) * 100);
  const tiltNorm = Math.min(100, (tilt / 4.0) * 100);
  const crackNorm = Math.min(100, (crack / 3.5) * 100);
  const vibNorm = Math.min(100, (vibration / 1.0) * 100);
  const neighborBoost = includeCorrelation ? 65 : 15;

  const weatherDampingFactor = rainfall > 20 ? 0.82 : rainfall > 10 ? 0.90 : 0.98;

  const rawScore =
    dispNorm * 0.31 +
    tiltNorm * 0.24 +
    crackNorm * 0.18 +
    vibNorm * 0.08 +
    neighborBoost * 0.15;

  const score = Math.round(Math.min(99, Math.max(12, rawScore * weatherDampingFactor)));
  const level = classifyRisk(score);

  return { score, level };
}

export function generateSensorHistory(baseDisplacement: number, baseTilt: number, baseCrack: number, baseRisk: number) {
  const points = [];
  const hours = ['24h', '20h', '16h', '12h', '8h', '4h', '2h', '1h', '30m', '10m', 'Now'];
  
  for (let i = 0; i < hours.length; i++) {
    const factor = (i / (hours.length - 1));
    const noise = (Math.sin(i * 1.5) * 0.1);
    const dispVal = +(baseDisplacement * (0.6 + 0.4 * factor) + noise).toFixed(2);
    const tiltVal = +(baseTilt * (0.7 + 0.3 * factor) + (noise * 0.05)).toFixed(2);
    const crackVal = +(baseCrack * (0.5 + 0.5 * factor)).toFixed(2);
    const riskVal = Math.round(baseRisk * (0.65 + 0.35 * factor));

    points.push({
      time: hours[i],
      displacement: Math.max(0.2, dispVal),
      tilt: Math.max(0.1, tiltVal),
      vibration: +(0.15 + (riskVal > 60 ? 0.5 : 0.05) * factor).toFixed(2),
      crack: Math.max(0.1, crackVal),
      riskScore: Math.min(99, Math.max(15, riskVal)),
    });
  }

  return points;
}
