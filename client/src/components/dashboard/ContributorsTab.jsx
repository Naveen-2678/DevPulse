import React, { useState } from 'react';
import {
  Users,
  Award,
  Flame,
  GitCommit,
  GitPullRequest,
  TrendingUp,
  Search,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { useRepo } from '../../context/RepoContext';
import { formatNumber } from '../../utils/formatters';

export const ContributorsTab = () => {
  const { analyticsData, setSelectedContributor } = useRepo();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('productivity');

  if (!analyticsData) return null;

  const { contributors } = analyticsData;

  const filtered = contributors.filter(
    (c) =>
      c.login.toLowerCase().includes(search.toLowerCase()) ||
      (c.name || '').toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'productivity') return b.productivityScore - a.productivityScore;
    if (sortBy === 'commits') return b.commitCount - a.commitCount;
    if (sortBy === 'additions') return b.additions - a.additions;
    if (sortBy === 'prs') return (b.prsMerged || 1) - (a.prsMerged || 1);
    return 0;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/40 p-6 md:p-8 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold text-white flex items-center gap-2">
              <Award className="w-6 h-6 text-brand-400" />
              <span>Developer Productivity & Impact Matrix</span>
            </h2>
            <p className="text-xs md:text-sm text-slate-300 mt-1 max-w-2xl">
              Composite index evaluating commit volume, code quality, PR merge velocity, and collaboration cadence.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <span className="px-3.5 py-1.5 rounded-xl bg-brand-500/20 text-brand-300 border border-brand-500/30 text-xs font-bold">
              {contributors.length} Active Engineers
            </span>
          </div>
        </div>
      </div>

      {/* Filter and Sort Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search contributor by name or handle..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-slate-950 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-600 focus:border-brand-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400 font-semibold">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-brand-500 focus:outline-none"
          >
            <option value="productivity">Productivity Score</option>
            <option value="commits">Commit Count</option>
            <option value="additions">Code Growth (Lines)</option>
            <option value="prs">PRs Merged</option>
          </select>
        </div>
      </div>

      {/* Contributor Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.map((c, index) => (
          <div
            key={c.login}
            onClick={() => setSelectedContributor(c)}
            className="group relative rounded-3xl border border-slate-800 bg-slate-900/60 p-5 backdrop-blur-md hover:border-brand-500/50 hover:bg-slate-800/70 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3.5">
                <div className="relative">
                  <img
                    src={c.avatar_url}
                    alt={c.login}
                    className="w-12 h-12 rounded-2xl border-2 border-slate-700 group-hover:border-brand-400 transition"
                  />
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-300">
                    #{index + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-brand-300 transition">
                    {c.name || c.login}
                  </h3>
                  <p className="text-xs text-slate-400">@{c.login}</p>
                </div>
              </div>

              {/* Productivity Score Badge */}
              <div className="text-right">
                <div className="text-xl font-black text-brand-400">
                  {c.productivityScore}
                  <span className="text-xs text-slate-500 font-normal">/100</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  {c.impactGrade}
                </span>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-800/80 text-center">
              <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/50">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Commits</span>
                <p className="text-xs font-black text-white mt-0.5">{c.commitCount}</p>
              </div>
              <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/50">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">PRs Merged</span>
                <p className="text-xs font-black text-blue-400 mt-0.5">{c.prsMerged || 1}</p>
              </div>
              <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/50">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Net Churn</span>
                <p className="text-xs font-black text-purple-400 mt-0.5">+{formatNumber(c.additions)}</p>
              </div>
            </div>

            {/* Rhythm pill */}
            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
              <span className="text-slate-500">{c.workPattern}</span>
              <span className="text-brand-400 flex items-center gap-1 group-hover:translate-x-1 transition">
                <span>Drill down</span>
                <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
