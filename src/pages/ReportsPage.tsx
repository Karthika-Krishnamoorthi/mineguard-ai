import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { InspectionReport } from '../types';
import { ReportModal } from '../components/ReportModal';
import { getRiskColor } from '../utils/riskCalculation';
import {
  FileText,
  Sparkles,
  Download,
  Printer,
  Eye,
  ShieldCheck,
  Calendar,
  User,
  CheckCircle2,
  AlertTriangle,
  Search,
  Filter,
} from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const { reports } = useApp();
  const [selectedReport, setSelectedReport] = useState<InspectionReport | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredReports = reports.filter((rep) => {
    const matchesSearch =
      rep.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.panel.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || rep.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleOpenNewReport = () => {
    setSelectedReport(null);
    setIsModalOpen(true);
  };

  const handleViewReport = (rep: InspectionReport) => {
    setSelectedReport(rep);
    setIsModalOpen(true);
  };

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold font-tech text-slate-100 tracking-wide">
              Safety Inspection Reports
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              DGMS STRATA AUDIT
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Automated AI telemetry fusion reports, historical strata assessments, and compliance exports
          </p>
        </div>

        <button
          onClick={handleOpenNewReport}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-cyan-600/30 self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate New AI Report</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto text-xs">
          {(['ALL', 'Inspection Recommended', 'Completed', 'Under Review'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl font-mono font-semibold transition-colors shrink-0 ${
                statusFilter === st
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search reports by ID or panel..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Reports Grid / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredReports.map((report) => {
          const riskMeta = getRiskColor(report.riskLevel);

          return (
            <div
              key={report.id}
              className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all duration-200 shadow-xl flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-cyan-400">{report.id}</span>
                    <span className="text-slate-600">&bull;</span>
                    <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      {report.date}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold border ${riskMeta.badgeBg} ${riskMeta.badgeText} ${riskMeta.border}`}
                  >
                    {report.riskLevel} ({report.riskScore}%)
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-100">{report.title}</h3>
                  <p className="text-xs text-slate-400 font-medium mt-0.5">
                    {report.mineName} &bull; <strong className="text-slate-200">{report.panel}</strong>
                  </p>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800 line-clamp-2">
                  {report.summary}
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950/40 p-2 rounded-lg border border-slate-800/60 text-slate-400">
                  <div>
                    <span className="text-[10px] text-slate-500 block">AI Confidence:</span>
                    <span className="font-bold text-slate-200">{report.confidence}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Flagged Nodes:</span>
                    <span className="font-bold text-red-400">{report.criticalNodesCount} Critical</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500 flex items-center gap-1 font-mono">
                  <User className="w-3 h-3" /> {report.author}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleViewReport(report)}
                    className="px-3 py-1.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-200 text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Report</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Report Modal Component */}
      <ReportModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialReport={selectedReport}
      />
    </div>
  );
};
