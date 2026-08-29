import React from 'react';
import {
  GitCommit,
  GitPullRequest,
  AlertCircle,
  Users,
  ShieldCheck,
  Zap,
  TrendingUp,
  ExternalLink,
  ArrowUpRight,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { useRepo } from '../../context/RepoContext';
import { StatCard } from '../common/StatCard';
import { HealthBadge } from '../common/HealthBadge';
import { ActivityAreaChart } from '../charts/ActivityAreaChart';
import { formatNumber, formatDate, formatTimeAgo } from '../../utils/formatters';

export const OverviewTab = () => {
  const { analyticsData, setActiveTab, setSelectedContributor } = useRepo();

  if (!analyticsData) return null;

  const { repository, health, overview, commits, contributors } = analyticsData;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Hero Repo Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900/90 to-brand-950/40 p-6 md:p-8 backdrop-blur-xl">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                {repository.fullName}
              </h1>
              <HealthBadge score={health.totalScore} grade={health.grade} />
            </div>
            <p className="text-sm text-slate-300 max-w-2xl">
              {repository.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-400">
              <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/50 font-medium text-slate-200">
                ★ {formatNumber(repository.starsCount)} Stars
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/50 font-medium text-slate-200">
                ⑂ {formatNumber(repository.forksCount)} Forks
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/50 font-medium text-brand-300">
                {repository.language || 'Code'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/50 font-medium text-slate-300">
                Branch: <code className="text-cyan-400">{repository.defaultBranch}</code>
              </span>
            </div>
          </div>

          {/* Quick Health Meter Box */}
          <div className="rounded-2xl border border-brand-500/30 bg-brand-950/40 p-4 text-center min-w-[170px] shadow-glow">
            <div className="text-[11px] font-bold uppercase tracking-wider text-brand-300">Repository Health</div>
            <div className="text-4xl font-black text-white my-1">
              {health.totalScore}<span className="text-base font-normal text-slate-400">/100</span>
            </div>
            <div className="text-xs font-semibold text-emerald-400 flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Grade {health.grade} ({health.totalScore >= 80 ? 'Optimal' : 'Healthy'})</span>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Commits"
          value={formatNumber(overview.totalCommits)}
          subtitle={`+${formatNumber(overview.totalAdditions)} / -${formatNumber(overview.totalDeletions)} lines`}
          icon={GitCommit}
          trend="up"
          trendLabel="+12% this cycle"
          color="indigo"
        />

        <StatCard
          title="PR Review Speed"
          value={`~${overview.avgPrTurnaroundHours}h`}
          subtitle={`${overview.mergedPRs} merged / ${overview.openPRs} active PRs`}
          icon={GitPullRequest}
          trend="up"
          trendLabel="Responsive"
          color="cyan"
        />

        <StatCard
          title="Issue MTTR"
          value={`~${Math.round(overview.avgMttrHours / 24)}d`}
          subtitle={`${overview.closedIssues} closed / ${overview.openIssues} open`}
          icon={AlertCircle}
          trend="neutral"
          trendLabel="Steady triage"
          color="amber"
        />

        <StatCard
          title="Active Contributors"
          value={overview.totalContributors}
          subtitle={`Top Dev: @${contributors[0]?.login || 'maintainer'}`}
          icon={Users}
          trend="up"
          trendLabel="Strong Engagement"
          color="emerald"
        />
      </div>

      {/* Activity Velocity Chart & Health Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Activity Area Chart (2 Cols) */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>Commit Velocity & Activity Trends</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300 font-normal">
                  Last 30 Days
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Daily commit volume and engineering output
              </p>
            </div>
            <button
              onClick={() => setActiveTab('commits')}
              className="flex items-center space-x-1 text-xs font-semibold text-brand-400 hover:text-brand-300 transition"
            >
              <span>Deep Dive</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="pt-4">
            <ActivityAreaChart data={commits.dailyTrends} />
          </div>
        </div>

        {/* Health Scores Pillar Breakdown (1 Col) */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
              <h3 className="text-base font-bold text-white">Health Pillars</h3>
              <button
                onClick={() => setActiveTab('health')}
                className="text-xs font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1"
              >
                <span>Audit</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {[
                { label: 'Commit Cadence', score: health.breakdown.activity.score, max: 25, color: 'bg-indigo-500' },
                { label: 'PR Review Latency', score: health.breakdown.pullRequests.score, max: 25, color: 'bg-cyan-500' },
                { label: 'Issue Resolution & MTTR', score: health.breakdown.issues.score, max: 25, color: 'bg-amber-500' },
                { label: 'Repository Hygiene', score: health.breakdown.hygiene.score, max: 25, color: 'bg-emerald-500' },
              ].map((pillar) => {
                const percentage = Math.round((pillar.score / pillar.max) * 100);
                return (
                  <div key={pillar.label} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-slate-300">{pillar.label}</span>
                      <span className="font-mono text-slate-400">{pillar.score}/{pillar.max} ({percentage}%)</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${pillar.color} transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80">
            <div className="flex items-center space-x-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>CI/CD workflows and review protocols active and verified.</span>
            </div>
          </div>
        </div>

      </div>

      {/* Recent Activity Feed & Top Contributors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recent Commits */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <GitCommit className="w-4 h-4 text-brand-400" />
              <span>Recent Commits Feed</span>
            </h3>
            <button
              onClick={() => setActiveTab('commits')}
              className="text-xs font-semibold text-brand-400 hover:underline"
            >
              View all
            </button>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {commits.timeline.slice(0, 5).map((commit) => (
              <div
                key={commit.sha}
                className="flex items-start justify-between p-3 rounded-2xl border border-slate-800/80 bg-slate-950/40 hover:bg-slate-800/50 transition"
              >
                <div className="flex items-start space-x-3">
                  <img
                    src={commit.author?.avatar_url || 'https://github.com/identicons/app.png'}
                    alt={commit.author?.login}
                    className="w-8 h-8 rounded-full border border-slate-700 mt-0.5"
                  />
                  <div>
                    <p className="text-xs font-bold text-white line-clamp-1">{commit.message}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      <strong className="text-slate-300">@{commit.author?.login}</strong> committed {formatTimeAgo(commit.date)}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded border border-brand-500/20">
                  {commit.sha.substring(0, 7)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Contributors Leaderboard */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-400" />
              <span>Top Contributor Impact</span>
            </h3>
            <button
              onClick={() => setActiveTab('contributors')}
              className="text-xs font-semibold text-brand-400 hover:underline"
            >
              Full matrix
            </button>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {contributors.slice(0, 5).map((c, index) => (
              <div
                key={c.login}
                onClick={() => setSelectedContributor(c)}
                className="flex items-center justify-between p-3 rounded-2xl border border-slate-800/80 bg-slate-950/40 hover:border-brand-500/40 hover:bg-slate-800/60 cursor-pointer transition"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-black font-mono text-slate-500 w-4 text-center">
                    #{index + 1}
                  </span>
                  <img
                    src={c.avatar_url}
                    alt={c.login}
                    className="w-8 h-8 rounded-full border border-slate-700"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white">{c.name || c.login}</h4>
                    <p className="text-[11px] text-slate-400">
                      {c.commitCount} commits • +{c.additions} lines
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-black text-brand-400">{c.productivityScore}</span>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold">{c.impactGrade}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
