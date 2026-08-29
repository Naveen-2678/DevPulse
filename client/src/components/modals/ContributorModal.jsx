import React from 'react';
import { X, GitCommit, GitPullRequest, Code2, Clock, Flame, Award, ExternalLink } from 'lucide-react';
import { useRepo } from '../../context/RepoContext';
import { ContributorRadarChart } from '../charts/ContributorRadarChart';

export const ContributorModal = () => {
  const { selectedContributor, setSelectedContributor, selectedRepo } = useRepo();

  if (!selectedContributor) return null;

  const c = selectedContributor;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-xl max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => setSelectedContributor(null)}
          className="absolute right-4 top-4 p-2 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Profile Header */}
        <div className="flex items-center space-x-4 border-b border-slate-800 pb-5">
          <img
            src={c.avatar_url}
            alt={c.login}
            className="w-16 h-16 rounded-2xl border-2 border-brand-500/40 shadow-glow"
          />
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-bold text-white">{c.name || c.login}</h3>
              <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-brand-500/20 text-brand-300 border border-brand-500/30">
                {c.impactGrade}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-2">
              <span>@{c.login}</span>
              <span>•</span>
              <span className="text-cyan-400">{c.workPattern}</span>
            </p>
          </div>
        </div>

        {/* Impact Score Hero */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 text-center">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Productivity Score</div>
            <div className="text-2xl font-black text-brand-400 mt-1">{c.productivityScore}<span className="text-xs text-slate-500">/100</span></div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 text-center">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Commits</div>
            <div className="text-2xl font-black text-emerald-400 mt-1">{c.commitCount}</div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 text-center">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">PRs Merged</div>
            <div className="text-2xl font-black text-blue-400 mt-1">{c.prsMerged || 1}</div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 text-center">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Net Code Churn</div>
            <div className="text-2xl font-black text-purple-400 mt-1">+{c.additions}</div>
          </div>
        </div>

        {/* Radar Impact Map */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4 mb-5">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Developer Competency & Impact Radar</h4>
          <ContributorRadarChart contributor={c} />
        </div>

        {/* Action Link */}
        <div className="flex justify-end">
          <a
            href={`https://github.com/${c.login}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-xs font-bold text-white transition"
          >
            <span>View GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
