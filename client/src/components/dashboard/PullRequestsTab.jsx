import React, { useState } from 'react';
import {
  GitPullRequest,
  CheckCircle2,
  Clock,
  MessageSquare,
  Users,
  ExternalLink,
  Filter,
} from 'lucide-react';
import { useRepo } from '../../context/RepoContext';
import { PrTurnaroundBarChart } from '../charts/PrTurnaroundBarChart';
import { IssueAgingDonutChart } from '../charts/IssueAgingDonutChart';
import { formatNumber, formatDate, formatTimeAgo, formatHoursToDays } from '../../utils/formatters';

export const PullRequestsTab = () => {
  const { analyticsData } = useRepo();
  const [statusFilter, setStatusFilter] = useState('all');

  if (!analyticsData) return null;

  const { pullRequests } = analyticsData;

  const filteredPrs = pullRequests.list.filter((pr) => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'merged') return pr.merged;
    if (statusFilter === 'open') return pr.state === 'open';
    if (statusFilter === 'closed') return pr.state === 'closed' && !pr.merged;
    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top PR Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-5 backdrop-blur-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Merged PRs</span>
          <div className="text-3xl font-extrabold text-white mt-2">{pullRequests.mergedCount}</div>
          <p className="text-xs text-slate-400 mt-1">Successfully deployed code</p>
        </div>

        <div className="rounded-2xl border border-blue-500/20 bg-blue-950/20 p-5 backdrop-blur-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">Open PRs</span>
          <div className="text-3xl font-extrabold text-white mt-2">{pullRequests.openCount}</div>
          <p className="text-xs text-slate-400 mt-1">Under active review</p>
        </div>

        <div className="rounded-2xl border border-brand-500/20 bg-brand-950/20 p-5 backdrop-blur-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-400">Avg Turnaround Latency</span>
          <div className="text-3xl font-extrabold text-white mt-2">~{pullRequests.avgTurnaroundHours}h</div>
          <p className="text-xs text-slate-400 mt-1">Creation to merge timeline</p>
        </div>

        <div className="rounded-2xl border border-purple-500/20 bg-purple-950/20 p-5 backdrop-blur-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">Review Efficiency</span>
          <div className="text-3xl font-extrabold text-purple-400 mt-2">
            {pullRequests.avgTurnaroundHours <= 48 ? 'Optimal (<48h)' : 'Moderate'}
          </div>
          <p className="text-xs text-slate-400 mt-1">Based on industry SLA</p>
        </div>
      </div>

      {/* PR Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Turnaround by Size (2 Cols) */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
            <div>
              <h3 className="text-base font-bold text-white">PR Size vs Turnaround Velocity</h3>
              <p className="text-xs text-slate-400 mt-0.5">Correlation between lines of code and review time</p>
            </div>
          </div>
          <PrTurnaroundBarChart sizeBreakdown={pullRequests.sizeBreakdown} />
        </div>

        {/* Status Distribution (1 Col) */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
            <div>
              <h3 className="text-base font-bold text-white">PR Status Flow</h3>
              <p className="text-xs text-slate-400 mt-0.5">Merged vs Open vs Closed</p>
            </div>
          </div>
          <IssueAgingDonutChart data={pullRequests.statusDistribution} />
        </div>

      </div>

      {/* Pull Requests List */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-800/80 gap-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <GitPullRequest className="w-5 h-5 text-cyan-400" />
              <span>Pull Request Activity Feed</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Recent pull requests with reviewers and turnaround speed</p>
          </div>

          <div className="flex items-center space-x-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            {['all', 'merged', 'open', 'closed'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1 rounded-lg font-semibold capitalize transition ${
                  statusFilter === status
                    ? 'bg-brand-600 text-white shadow-glow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 divide-y divide-slate-800/80 max-h-[520px] overflow-y-auto">
          {filteredPrs.map((pr) => (
            <div key={pr.id} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-slate-800/30 px-2 rounded-xl transition">
              <div className="flex items-start space-x-3.5">
                <img
                  src={pr.user?.avatar_url || 'https://github.com/identicons/app.png'}
                  alt={pr.user?.login}
                  className="w-9 h-9 rounded-full border border-slate-700 mt-0.5"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <a
                      href={pr.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold text-white hover:text-brand-300 transition flex items-center gap-1.5"
                    >
                      <span>{pr.title}</span>
                      <ExternalLink className="w-3 h-3 text-slate-500" />
                    </a>
                    
                    {pr.merged ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        Merged
                      </span>
                    ) : pr.state === 'open' ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                        Open
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        Closed
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 mt-1.5">
                    <span className="font-semibold text-slate-300">@{pr.user?.login}</span>
                    <span>•</span>
                    <span>Created {formatDate(pr.createdAt)}</span>
                    {pr.turnaroundHours && (
                      <>
                        <span>•</span>
                        <span className="text-cyan-400 font-medium">Turnaround: ~{pr.turnaroundHours}h</span>
                      </>
                    )}
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300 font-mono">
                      {pr.sizeCategory} (+{pr.additions} / -{pr.deletions})
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 self-end sm:self-auto text-xs text-slate-400">
                <div className="flex items-center space-x-1" title="Comments">
                  <MessageSquare className="w-3.5 h-3.5 text-slate-500" />
                  <span>{pr.commentsCount}</span>
                </div>
                <div className="flex items-center space-x-1" title="Reviewers">
                  <Users className="w-3.5 h-3.5 text-slate-500" />
                  <span>{pr.reviewersCount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
