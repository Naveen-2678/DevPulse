import React from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  GitPullRequest,
  Clock,
  Zap,
  BookOpen,
  Scale,
  Sparkles,
} from 'lucide-react';
import { useRepo } from '../../context/RepoContext';

export const HealthTab = () => {
  const { analyticsData } = useRepo();

  if (!analyticsData) return null;

  const { health, repository } = analyticsData;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Health Hero Card */}
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/30 p-6 md:p-8 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <span className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <ShieldCheck className="w-8 h-8" />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold text-white">Repository Health & Hygiene Audit</h2>
                <p className="text-xs md:text-sm text-slate-300">
                  Comprehensive audit for {repository.fullName} based on developer velocity, code reviews, and community standards.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
            <div className="text-center">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Overall Grade</div>
              <div className="text-3xl font-black text-emerald-400 mt-1">{health.grade}</div>
            </div>
            <div className="h-10 w-px bg-slate-800" />
            <div className="text-center">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Score</div>
              <div className="text-3xl font-black text-white mt-1">{health.totalScore}<span className="text-xs text-slate-500 font-normal">/100</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            title: 'Commit Cadence',
            score: health.breakdown.activity.score,
            max: 25,
            percentage: health.breakdown.activity.percentage,
            icon: Zap,
            color: 'indigo',
            desc: 'Regular commit frequency and branch merge cadence.',
          },
          {
            title: 'PR Review Latency',
            score: health.breakdown.pullRequests.score,
            max: 25,
            percentage: health.breakdown.pullRequests.percentage,
            icon: GitPullRequest,
            color: 'cyan',
            desc: `Average turnaround: ~${health.breakdown.pullRequests.avgTurnaroundHours}h`,
          },
          {
            title: 'Issue Resolution',
            score: health.breakdown.issues.score,
            max: 25,
            percentage: health.breakdown.issues.percentage,
            icon: Clock,
            color: 'amber',
            desc: `Mean time to resolve: ~${Math.round(health.breakdown.issues.avgMttrHours / 24)}d`,
          },
          {
            title: 'Repository Hygiene',
            score: health.breakdown.hygiene.score,
            max: 25,
            percentage: health.breakdown.hygiene.percentage,
            icon: FileCheck,
            color: 'emerald',
            desc: 'Documentation, license, and CI/CD pipelines verified.',
          },
        ].map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div key={pillar.title} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{pillar.title}</span>
                <Icon className="w-5 h-5 text-brand-400" />
              </div>

              <div className="mt-3 flex items-baseline justify-between">
                <div className="text-2xl font-black text-white">{pillar.score}/{pillar.max}</div>
                <span className="text-xs font-bold text-emerald-400">{pillar.percentage}%</span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-slate-800 mt-2 overflow-hidden">
                <div
                  className="h-full bg-brand-500 rounded-full transition-all duration-500"
                  style={{ width: `${pillar.percentage}%` }}
                />
              </div>

              <p className="text-[11px] text-slate-400 mt-2 font-medium">{pillar.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Hygiene Standards Checklist & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Repository Hygiene Checks */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
          <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-emerald-400" />
            <span>Repository Hygiene Checklist</span>
          </h3>

          <div className="space-y-3">
            {[
              { label: 'README.md Documentation', status: repository.hasReadme !== false, desc: 'Project overview and quickstart setup guide' },
              { label: 'Open Source License', status: Boolean(repository.license), desc: `Governed by ${repository.license || 'MIT'} license` },
              { label: 'Contributing Guidelines (CONTRIBUTING.md)', status: repository.hasContributing !== false, desc: 'Code standards, PR templates, and issue guides' },
              { label: 'Automated CI/CD Workflow Pipeline', status: repository.hasCi !== false, desc: 'Automated testing and build validation triggers' },
            ].map((check) => (
              <div
                key={check.label}
                className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-800/80 bg-slate-950/40"
              >
                <div className="flex items-start space-x-3">
                  <div className={`mt-0.5 p-1 rounded-full ${check.status ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{check.label}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">{check.desc}</p>
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  check.status ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                }`}>
                  {check.status ? 'Verified' : 'Missing'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Actionable Health Recommendations */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
          <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-400" />
            <span>Actionable Health Optimization Plan</span>
          </h3>

          <div className="space-y-3">
            {health.recommendations.map((rec, index) => (
              <div
                key={index}
                className={`p-3.5 rounded-2xl border ${
                  rec.severity === 'good'
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                    : rec.severity === 'high'
                    ? 'bg-rose-950/20 border-rose-500/30 text-rose-300'
                    : 'bg-amber-950/20 border-amber-500/30 text-amber-300'
                }`}
              >
                <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider mb-1">
                  <span>[{rec.category}]</span>
                  <span>•</span>
                  <span className="capitalize">{rec.severity} impact</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">{rec.message}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
