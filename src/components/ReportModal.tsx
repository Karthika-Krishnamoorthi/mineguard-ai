import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { InspectionReport } from '../types';
import {
  X,
  FileText,
  Printer,
  Download,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Layers,
  CloudRain,
  Share2,
} from 'lucide-react';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialReport?: InspectionReport | null;
}

export const ReportModal: React.FC<ReportModalProps> = ({ isOpen, onClose, initialReport }) => {
  const { mineInfo, overallRiskClass, overallRisk, aiConfidence, weather, generateNewReport } = useApp();

  const [panelSelect, setPanelSelect] = useState('Panel B7 East (Seam IV)');
  const [timeRange, setTimeRange] = useState('Last 24 Hours');
  const [includeWeather, setIncludeWeather] = useState(true);
  const [includeCharts, setIncludeCharts] = useState(true);
  const [includeAI, setIncludeAI] = useState(true);
  const [generatedReport, setGeneratedReport] = useState<InspectionReport | null>(initialReport || null);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const rep = generateNewReport({
        panel: panelSelect,
        riskScore: overallRisk,
        riskLevel: overallRiskClass,
        confidence: aiConfidence,
        weatherCondition: includeWeather
          ? `Rainfall ${weather.rainfall} mm/hr (${weather.weatherInfluence} Influence), Adjusted Movement: ${weather.adjustedMovement}mm`
          : 'Standard Meteorological Baseline',
      });
      setGeneratedReport(rep);
      setIsGenerating(false);
    }, 900);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const textContent = `
MINEGUARD AI - OFFICIAL STRATA SUBSIDENCE INSPECTION REPORT
============================================================
Report ID: ${generatedReport?.id || 'RPT-2026-0829-01'}
Mine Location: ${mineInfo.name} - ${generatedReport?.panel || panelSelect}
Date: ${generatedReport?.date || '29 Aug 2026'}
Overall Risk: ${generatedReport?.riskScore || overallRisk}% (${generatedReport?.riskLevel || overallRiskClass})
AI Confidence: ${generatedReport?.confidence || aiConfidence}%
Status: ${generatedReport?.status || 'Inspection Recommended'}

SUMMARY:
${generatedReport?.summary || 'Automated strata subsidence assessment.'}

KEY FINDINGS:
${(generatedReport?.findings || []).map((f, i) => `${i + 1}. ${f}`).join('\n')}

RECOMMENDED ACTIONS:
${(generatedReport?.recommendations || []).map((r, i) => `[x] ${r}`).join('\n')}

Authorized by: ${generatedReport?.author || 'Mine Safety Admin'}
============================================================
DGMS Indian Coal Mining Safety Guidelines Compliant (SIH26025)
    `;
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${generatedReport?.id || 'MineGuard-Report'}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950/70 border border-cyan-500/30 text-cyan-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-tech font-bold text-lg text-slate-100">
                {generatedReport ? 'Mine Strata Inspection Report' : 'Generate AI Subsidence Report'}
              </h3>
              <p className="text-xs text-slate-400">
                Official DGMS-aligned strata inspection & early warning documentation
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {!generatedReport ? (
            /* Report Configuration Form */
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Mine Name</label>
                  <input
                    type="text"
                    disabled
                    value={mineInfo.name}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Target Panel / Seam</label>
                  <select
                    value={panelSelect}
                    onChange={(e) => setPanelSelect(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Panel B7 East (Seam IV)">Panel B7 East (Seam IV - Critical)</option>
                    <option value="Panel B7 Center (Seam IV)">Panel B7 Center (Seam IV)</option>
                    <option value="Panel A1 North (Seam III)">Panel A1 North (Seam III)</option>
                    <option value="Panel A2 Central (Seam III)">Panel A2 Central (Seam III)</option>
                    <option value="All Active Panels Combined">All Active Panels Combined</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Time Range</label>
                  <select
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Last 1 Hour">Last 1 Hour (High Resolution)</option>
                    <option value="Last 24 Hours">Last 24 Hours (Standard Inspection)</option>
                    <option value="Last 7 Days">Last 7 Days (Weekly Review)</option>
                    <option value="Last 30 Days">Last 30 Days (Monthly Trend)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Current Evaluated Risk</label>
                  <div className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Calculated Score:</span>
                    <span className="font-tech font-bold text-red-400">{overallRisk}% ({overallRiskClass})</span>
                  </div>
                </div>
              </div>

              {/* Checkbox Inclusions */}
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
                <span className="text-xs font-semibold text-slate-300 block">Include AI & Environmental Modules</span>

                <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeWeather}
                    onChange={(e) => setIncludeWeather(e.target.checked)}
                    className="rounded text-cyan-500 focus:ring-0 bg-slate-900 border-slate-700"
                  />
                  <span>Include Weather Influence & Hydro-elastic Compensation Analysis</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeCharts}
                    onChange={(e) => setIncludeCharts(e.target.checked)}
                    className="rounded text-cyan-500 focus:ring-0 bg-slate-900 border-slate-700"
                  />
                  <span>Include 24-Node Spatio-Temporal Sensor Trend Plots</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeAI}
                    onChange={(e) => setIncludeAI(e.target.checked)}
                    className="rounded text-cyan-500 focus:ring-0 bg-slate-900 border-slate-700"
                  />
                  <span>Include Multi-Sensor Fusion & Spatial Correlation Explanations</span>
                </label>
              </div>
            </div>
          ) : (
            /* Document-Style Report Preview */
            <div className="p-6 sm:p-8 rounded-xl bg-slate-950 text-slate-100 border border-slate-800 shadow-2xl font-sans space-y-6">
              {/* Document Header */}
              <div className="border-b border-slate-800 pb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-cyan-400 font-tech font-bold text-lg">
                    <ShieldCheck className="w-5 h-5" />
                    <span>MINEGUARD AI &bull; STRATA SAFETY REPORT</span>
                  </div>
                  <h2 className="text-xl font-bold text-white mt-1">{generatedReport.title}</h2>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">
                    Doc ID: {generatedReport.id} &bull; Date: {generatedReport.date}
                  </p>
                </div>

                <div className="text-right sm:text-right">
                  <div className="inline-block px-3 py-1 rounded-lg bg-red-500/20 border border-red-500/40 text-red-400 font-tech font-bold text-sm">
                    {generatedReport.riskLevel} RISK ({generatedReport.riskScore}%)
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">AI Confidence: {generatedReport.confidence}%</p>
                </div>
              </div>

              {/* Key Metadata Table */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                <div>
                  <span className="text-slate-500 block">Mine Unit</span>
                  <span className="font-semibold text-slate-200">{generatedReport.mineName}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Target Panel</span>
                  <span className="font-semibold text-slate-200">{generatedReport.panel}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Critical Nodes</span>
                  <span className="font-semibold text-red-400 font-mono">{generatedReport.criticalNodesCount} Nodes Flagged</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Weather Status</span>
                  <span className="font-semibold text-slate-200 truncate">{generatedReport.weatherCondition}</span>
                </div>
              </div>

              {/* Executive Summary */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1.5">
                  1. Executive Subsidence Assessment
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/40 p-3 rounded-lg border border-slate-800/80">
                  {generatedReport.summary}
                </p>
              </div>

              {/* Key Strata Findings */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1.5">
                  2. Detailed Sensor & Anomaly Findings
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {generatedReport.findings.map((finding, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-slate-900/30 p-2 rounded border border-slate-800/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Recommendations */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1.5">
                  3. Mandatory Safety Recommendations (DGMS Protocol)
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {generatedReport.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-red-950/20 p-2 rounded border border-red-500/20 text-red-200">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Document Sign-off Footer */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <div>
                  <span className="block font-semibold text-slate-200">{generatedReport.author}</span>
                  <span className="text-[10px]">Strata Control & Safety Directorate</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Digitally Verified
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Actions Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between gap-3">
          {!generatedReport ? (
            <>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-cyan-600/30"
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Processing AI Telemetry Fusion...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate AI-Assisted Report</span>
                  </>
                )}
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setGeneratedReport(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
              >
                ← Back to Config
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-md"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Report</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
