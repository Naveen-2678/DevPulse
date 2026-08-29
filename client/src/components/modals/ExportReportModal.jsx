import React, { useState } from 'react';
import { Download, FileCode, FileSpreadsheet, FileText, X, Check } from 'lucide-react';
import { useRepo } from '../../context/RepoContext';
import { reportApi } from '../../api/endpoints';

export const ExportReportModal = ({ isOpen, onClose }) => {
  const { selectedRepo, analyticsData } = useRepo();
  const [reportType, setReportType] = useState('weekly_digest');
  const [exportFormat, setExportFormat] = useState('markdown');
  const [dataType, setDataType] = useState('commits');

  if (!isOpen) return null;

  const handleDownload = () => {
    const url = reportApi.exportUrl(
      selectedRepo.owner,
      selectedRepo.name,
      exportFormat,
      dataType,
      reportType
    );
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <Download className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Export Analytics Data</h3>
            <p className="text-xs text-slate-400">Export metrics for {selectedRepo.fullName}</p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Format selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Export Format</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'markdown', label: 'Markdown', icon: FileText },
                { id: 'csv', label: 'CSV Table', icon: FileSpreadsheet },
                { id: 'json', label: 'JSON Payload', icon: FileCode },
              ].map((fmt) => {
                const Icon = fmt.icon;
                const active = exportFormat === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    onClick={() => setExportFormat(fmt.id)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-semibold transition ${
                      active
                        ? 'border-brand-500 bg-brand-500/20 text-white shadow-glow'
                        : 'border-slate-800 bg-slate-950 text-slate-400 hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className="w-5 h-5 mb-1 text-brand-400" />
                    <span>{fmt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {exportFormat === 'csv' && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Data Stream</label>
              <select
                value={dataType}
                onChange={(e) => setDataType(e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500"
              >
                <option value="commits">Commit History & Additions/Deletions</option>
                <option value="contributors">Contributor Leaderboard & Scores</option>
                <option value="pullRequests">Pull Requests & Turnaround Latencies</option>
              </select>
            </div>
          )}

          {exportFormat === 'markdown' && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Report Template</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500"
              >
                <option value="weekly_digest">Weekly Engineering Digest</option>
                <option value="executive_summary">Executive Summary Report</option>
                <option value="developer_impact">Developer Impact & Churn Spotlight</option>
                <option value="health_audit">Repository Health & Hygiene Audit</option>
              </select>
            </div>
          )}

          <div className="pt-2">
            <button
              onClick={handleDownload}
              className="w-full rounded-xl bg-gradient-to-r from-brand-600 to-cyan-600 py-3 text-xs font-bold text-white shadow-glow hover:opacity-90 transition flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download {exportFormat.toUpperCase()}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
