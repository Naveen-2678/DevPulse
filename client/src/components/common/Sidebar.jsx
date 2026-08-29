import React from 'react';
import {
  LayoutDashboard,
  GitCommit,
  GitPullRequest,
  AlertCircle,
  Users,
  ShieldCheck,
  FileText,
  Flame,
  Zap,
} from 'lucide-react';
import { useRepo } from '../../context/RepoContext';

export const Sidebar = () => {
  const { activeTab, setActiveTab, analyticsData } = useRepo();

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, badge: null },
    { id: 'commits', label: 'Commits & Churn', icon: GitCommit, badge: analyticsData?.overview?.totalCommits },
    { id: 'pullRequests', label: 'Pull Requests', icon: GitPullRequest, badge: analyticsData?.overview?.openPRs },
    { id: 'issues', label: 'Issues & MTTR', icon: AlertCircle, badge: analyticsData?.overview?.openIssues },
    { id: 'contributors', label: 'Developer Matrix', icon: Users, badge: analyticsData?.overview?.totalContributors },
    { id: 'health', label: 'Health Audit', icon: ShieldCheck, badge: analyticsData?.health ? `${analyticsData.health.totalScore}%` : null },
    { id: 'reports', label: 'Reports & Export', icon: FileText, badge: 'Auto' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-slate-800/80 bg-[#0B0F19]/95 p-4 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        <div>
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            Analytics Modules
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-glow'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge != null && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-800 text-slate-400 border border-slate-700/50'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quick Insights Widget */}
        {analyticsData?.overview && (
          <div className="rounded-2xl border border-brand-500/20 bg-gradient-to-b from-brand-950/40 to-slate-900/60 p-4">
            <div className="flex items-center space-x-2 text-brand-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Zap className="w-3.5 h-3.5" />
              <span>Velocity Metric</span>
            </div>
            <p className="text-xs text-slate-300">
              PR Turnaround speed average is{' '}
              <strong className="text-white">{analyticsData.overview.avgPrTurnaroundHours}h</strong> with code churn ratio of{' '}
              <strong className="text-white">{analyticsData.overview.churnRatio}</strong>.
            </p>
          </div>
        )}
      </div>

      {/* Footer Branding */}
      <div className="border-t border-slate-800/80 pt-4 px-2">
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>DevPulse Engine</span>
          <span className="flex items-center gap-1 text-emerald-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            Active
          </span>
        </div>
      </div>
    </aside>
  );
};
