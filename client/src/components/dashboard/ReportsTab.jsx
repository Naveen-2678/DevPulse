import React, { useState, useEffect } from 'react';
import {
  FileText,
  Sparkles,
  Download,
  Copy,
  Check,
  Calendar,
  Layers,
  FileCode,
  FileSpreadsheet,
} from 'lucide-react';
import { useRepo } from '../../context/RepoContext';
import { reportApi } from '../../api/endpoints';
import { ExportReportModal } from '../modals/ExportReportModal';

export const ReportsTab = () => {
  const { selectedRepo } = useRepo();
  const [reportType, setReportType] = useState('weekly_digest');
  const [generatedReport, setGeneratedReport] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const handleGenerate = async (typeToUse = reportType) => {
    setIsGenerating(true);
    try {
      const res = await reportApi.generateReport(selectedRepo.owner, selectedRepo.name, typeToUse);
      if (res.data.success) {
        setGeneratedReport(res.data.report);
      }
    } catch (err) {
      console.error('Failed to generate report:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    if (selectedRepo.owner && selectedRepo.name) {
      handleGenerate('weekly_digest');
    }
  }, [selectedRepo.owner, selectedRepo.name]);

  const handleCopyMarkdown = () => {
    if (!generatedReport) return;
    navigator.clipboard.writeText(generatedReport.markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Controls Banner */}
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/30 p-6 md:p-8 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold text-white flex items-center gap-2">
              <FileText className="w-6 h-6 text-cyan-400" />
              <span>Automated Activity & Productivity Reporting</span>
            </h2>
            <p className="text-xs md:text-sm text-slate-300 mt-1 max-w-2xl">
              Synthesize developer velocity, code churn, PR turnaround, and health metrics into executive digests and data exports.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsExportModalOpen(true)}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition shadow-md"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>Export Data (CSV/JSON)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Report Template Selector Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { id: 'weekly_digest', label: 'Weekly Digest', desc: 'Summary of commits, PRs & issues' },
          { id: 'executive_summary', label: 'Executive Summary', desc: 'High-level KPI overview & health' },
          { id: 'developer_impact', label: 'Developer Spotlight', desc: 'Individual impact & code churn' },
          { id: 'health_audit', label: 'Health & Hygiene Audit', desc: 'Pillar grades & recommendations' },
        ].map((item) => {
          const active = reportType === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setReportType(item.id);
                handleGenerate(item.id);
              }}
              className={`p-4 rounded-2xl border text-left transition-all ${
                active
                  ? 'border-brand-500 bg-brand-500/20 shadow-glow text-white'
                  : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <span className="text-xs font-bold block">{item.label}</span>
              <span className="text-[11px] text-slate-400 mt-1 block">{item.desc}</span>
            </button>
          );
        })}
      </div>

      {/* Generated Report Preview Area */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-800/80 gap-3">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <h3 className="text-base font-bold text-white">
              {generatedReport?.title || 'Generating Report...'}
            </h3>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyMarkdown}
              disabled={!generatedReport || isGenerating}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-800 text-xs font-semibold text-slate-200 hover:text-white hover:bg-slate-700 transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Markdown!' : 'Copy Markdown'}</span>
            </button>

            <button
              onClick={() => handleGenerate(reportType)}
              disabled={isGenerating}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-xs font-bold text-white transition disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isGenerating ? 'Regenerating...' : 'Regenerate'}</span>
            </button>
          </div>
        </div>

        {/* Formatted Markdown Box */}
        <div className="mt-4 p-5 rounded-2xl bg-slate-950/90 border border-slate-800/80 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto whitespace-pre-wrap max-h-[550px] overflow-y-auto">
          {isGenerating ? (
            <p className="text-slate-500 animate-pulse">Analyzing repository data and drafting report narrative...</p>
          ) : (
            generatedReport?.markdown || 'No report generated yet'
          )}
        </div>
      </div>

      <ExportReportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />

    </div>
  );
};
