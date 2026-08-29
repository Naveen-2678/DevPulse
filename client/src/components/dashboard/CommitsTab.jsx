import React, { useState } from 'react';
import { GitCommit, GitBranch, Plus, Minus, Copy, Check, ExternalLink, Calendar } from 'lucide-react';
import { useRepo } from '../../context/RepoContext';
import { ActivityAreaChart } from '../charts/ActivityAreaChart';
import { CodeChurnChart } from '../charts/CodeChurnChart';
import { CommitPunchcard } from '../charts/CommitPunchcard';
import { formatNumber, formatDate, formatTimeAgo } from '../../utils/formatters';

export const CommitsTab = () => {
  const { analyticsData } = useRepo();
  const [copiedSha, setCopiedSha] = useState(null);
  const [commitFilter, setCommitFilter] = useState('');

  if (!analyticsData) return null;

  const { commits, punchcard, repository } = analyticsData;

  const handleCopySha = (sha) => {
    navigator.clipboard.writeText(sha);
    setCopiedSha(sha);
    setTimeout(() => setCopiedSha(null), 1500);
  };

  const filteredCommits = commits.timeline.filter((c) =>
    c.message.toLowerCase().includes(commitFilter.toLowerCase()) ||
    (c.author?.name || '').toLowerCase().includes(commitFilter.toLowerCase()) ||
    (c.author?.login || '').toLowerCase().includes(commitFilter.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Churn KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 backdrop-blur-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Commits Tracked</span>
          <div className="text-3xl font-extrabold text-white mt-2">{formatNumber(commits.timeline.length)}</div>
          <p className="text-xs text-brand-400 mt-1 font-medium">Synced from default branch</p>
        </div>

        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-5 backdrop-blur-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Lines Added</span>
          <div className="text-3xl font-extrabold text-emerald-400 mt-2">+{formatNumber(commits.totalAdditions)}</div>
          <p className="text-xs text-slate-400 mt-1">Total growth in codebase</p>
        </div>

        <div className="rounded-2xl border border-rose-500/20 bg-rose-950/20 p-5 backdrop-blur-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-rose-400">Lines Deleted</span>
          <div className="text-3xl font-extrabold text-rose-400 mt-2">-{formatNumber(commits.totalDeletions)}</div>
          <p className="text-xs text-slate-400 mt-1">Refactored / pruned lines</p>
        </div>

        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-950/20 p-5 backdrop-blur-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">Code Churn Ratio</span>
          <div className="text-3xl font-extrabold text-cyan-400 mt-2">{commits.churnRatio}</div>
          <p className="text-xs text-slate-400 mt-1">Deletions / Additions balance</p>
        </div>
      </div>

      {/* Code Churn & Velocity Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Daily Code Churn (Additions vs Deletions)</h3>
              <p className="text-xs text-slate-400 mt-0.5">Line modifications over the last 30 days</p>
            </div>
          </div>
          <CodeChurnChart data={commits.dailyTrends} />
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Commit Frequency Over Time</h3>
              <p className="text-xs text-slate-400 mt-0.5">Daily commit cadence and distribution</p>
            </div>
          </div>
          <ActivityAreaChart data={commits.dailyTrends} />
        </div>
      </div>

      {/* 7x24 Punchcard Matrix */}
      <CommitPunchcard punchcard={punchcard} />

      {/* Detailed Commit Timeline Table */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-800/80 gap-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <GitCommit className="w-5 h-5 text-brand-400" />
              <span>Commit Activity Log</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Recent commit history with code stats and author details</p>
          </div>

          <input
            type="text"
            placeholder="Filter commits by author or message..."
            value={commitFilter}
            onChange={(e) => setCommitFilter(e.target.value)}
            className="w-full sm:w-64 rounded-xl border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs text-white placeholder-slate-600 focus:border-brand-500 focus:outline-none"
          />
        </div>

        <div className="mt-4 divide-y divide-slate-800/80 max-h-[500px] overflow-y-auto">
          {filteredCommits.map((commit) => (
            <div key={commit.sha} className="py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-slate-800/40 px-2 rounded-xl transition">
              <div className="flex items-start space-x-3.5">
                <img
                  src={commit.author?.avatar_url || 'https://github.com/identicons/app.png'}
                  alt={commit.author?.login}
                  className="w-9 h-9 rounded-full border border-slate-700 mt-0.5"
                />
                <div>
                  <a
                    href={commit.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold text-white hover:text-brand-300 transition flex items-center gap-1.5"
                  >
                    <span>{commit.message}</span>
                    <ExternalLink className="w-3 h-3 text-slate-500 opacity-0 group-hover:opacity-100" />
                  </a>
                  <div className="flex items-center space-x-2 text-[11px] text-slate-400 mt-1">
                    <span className="font-semibold text-slate-300">@{commit.author?.login}</span>
                    <span>•</span>
                    <span>{formatDate(commit.date)} ({formatTimeAgo(commit.date)})</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 self-end sm:self-auto">
                <span className="text-xs font-mono font-bold text-emerald-400">+{commit.stats?.additions || 0}</span>
                <span className="text-xs font-mono font-bold text-rose-400">-{commit.stats?.deletions || 0}</span>
                <button
                  onClick={() => handleCopySha(commit.sha)}
                  className="flex items-center space-x-1 font-mono text-[10px] text-brand-300 bg-slate-950 border border-slate-800 px-2.5 py-1 rounded-lg hover:border-brand-500/40 transition"
                  title="Click to copy SHA"
                >
                  {copiedSha === commit.sha ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{commit.sha.substring(0, 7)}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
