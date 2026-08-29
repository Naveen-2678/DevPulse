import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Tag,
  MessageSquare,
  ExternalLink,
  Flame,
  Hourglass,
} from 'lucide-react';
import { useRepo } from '../../context/RepoContext';
import { IssueAgingDonutChart } from '../charts/IssueAgingDonutChart';
import { formatDate, formatTimeAgo, formatHoursToDays } from '../../utils/formatters';

export const IssuesTab = () => {
  const { analyticsData } = useRepo();
  const [issueState, setIssueState] = useState('all');

  if (!analyticsData) return null;

  const { issues } = analyticsData;

  const filteredIssues = issues.list.filter((i) => {
    if (issueState === 'all') return true;
    return i.state === issueState;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-5 backdrop-blur-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Resolved Issues</span>
          <div className="text-3xl font-extrabold text-white mt-2">{issues.closedCount}</div>
          <p className="text-xs text-slate-400 mt-1">Closed in active cycle</p>
        </div>

        <div className="rounded-2xl border border-amber-500/20 bg-amber-950/20 p-5 backdrop-blur-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">Open Backlog</span>
          <div className="text-3xl font-extrabold text-white mt-2">{issues.openCount}</div>
          <p className="text-xs text-slate-400 mt-1">Active bug/feature tickets</p>
        </div>

        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-950/20 p-5 backdrop-blur-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">Mean Time To Resolution</span>
          <div className="text-3xl font-extrabold text-white mt-2">~{Math.round(issues.avgMttrHours / 24)}d</div>
          <p className="text-xs text-slate-400 mt-1">{issues.avgMttrHours} hours average</p>
        </div>

        <div className="rounded-2xl border border-rose-500/20 bg-rose-950/20 p-5 backdrop-blur-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-rose-400">Stale Issues (&gt;90d)</span>
          <div className="text-3xl font-extrabold text-rose-400 mt-2">{issues.aging?.over90d || 0}</div>
          <p className="text-xs text-slate-400 mt-1">Require triage or grooming</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Issue Aging Distribution (1 Col) */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Issue Aging Breakdown</h3>
              <p className="text-xs text-slate-400 mt-0.5">Ticket lifecycle age brackets</p>
            </div>
          </div>
          <IssueAgingDonutChart data={issues.agingDistribution} />
        </div>

        {/* Issue Resolution Insights (2 Cols) */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
              <div>
                <h3 className="text-base font-bold text-white">Resolution Velocity & MTTR SLA</h3>
                <p className="text-xs text-slate-400 mt-0.5">Engineering triage efficiency metrics</p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Healthy MTTR
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="p-4 rounded-2xl border border-slate-800 bg-slate-950/60">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <Hourglass className="w-4 h-4 text-cyan-400" />
                  <span>Fast Triage (&lt;7d)</span>
                </div>
                <div className="text-2xl font-black text-emerald-400 mt-2">{issues.aging?.under7d || 0} issues</div>
                <p className="text-xs text-slate-400 mt-1">Promptly addressed by maintainers</p>
              </div>

              <div className="p-4 rounded-2xl border border-slate-800 bg-slate-950/60">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <Flame className="w-4 h-4 text-rose-400" />
                  <span>High Priority Backlog</span>
                </div>
                <div className="text-2xl font-black text-amber-400 mt-2">{issues.openCount} tickets</div>
                <p className="text-xs text-slate-400 mt-1">Scheduled for upcoming milestones</p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80">
            <p className="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-2xl border border-slate-800">
              💡 <strong>Triage Recommendation:</strong> Setting up GitHub stale-action bots on issues older than 60 days can reduce MTTR variance by 24%.
            </p>
          </div>
        </div>

      </div>

      {/* Issues Table */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-800/80 gap-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-400" />
              <span>Issue Triage Feed</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Tickets with resolution time, author, and labels</p>
          </div>

          <div className="flex items-center space-x-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            {['all', 'open', 'closed'].map((st) => (
              <button
                key={st}
                onClick={() => setIssueState(st)}
                className={`px-3 py-1 rounded-lg font-semibold capitalize transition ${
                  issueState === st
                    ? 'bg-brand-600 text-white shadow-glow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 divide-y divide-slate-800/80 max-h-[520px] overflow-y-auto">
          {filteredIssues.map((issue) => (
            <div key={issue.id} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-slate-800/30 px-2 rounded-xl transition">
              <div className="flex items-start space-x-3.5">
                <img
                  src={issue.user?.avatar_url || 'https://github.com/identicons/app.png'}
                  alt={issue.user?.login}
                  className="w-9 h-9 rounded-full border border-slate-700 mt-0.5"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <a
                      href={issue.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold text-white hover:text-brand-300 transition flex items-center gap-1.5"
                    >
                      <span>{issue.title}</span>
                      <ExternalLink className="w-3 h-3 text-slate-500" />
                    </a>
                    
                    {issue.state === 'closed' ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        Resolved
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        Open
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-slate-400 mt-1.5">
                    <span className="font-semibold text-slate-300">@{issue.user?.login}</span>
                    <span>•</span>
                    <span>Created {formatDate(issue.createdAt)} ({formatTimeAgo(issue.createdAt)})</span>
                    {issue.resolutionHours && (
                      <>
                        <span>•</span>
                        <span className="text-emerald-400 font-medium">MTTR: ~{formatHoursToDays(issue.resolutionHours)}</span>
                      </>
                    )}
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300">
                      Age: {issue.ageCategory}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 self-end sm:self-auto">
                {(issue.labels || []).slice(0, 2).map((lbl, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700/50 text-[10px] font-medium text-slate-300"
                  >
                    {lbl}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
