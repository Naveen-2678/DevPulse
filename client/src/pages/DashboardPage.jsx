import React from 'react';
import { useRepo } from '../context/RepoContext';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { WelcomeLanding } from '../components/dashboard/WelcomeLanding';
import { OverviewTab } from '../components/dashboard/OverviewTab';
import { CommitsTab } from '../components/dashboard/CommitsTab';
import { PullRequestsTab } from '../components/dashboard/PullRequestsTab';
import { IssuesTab } from '../components/dashboard/IssuesTab';
import { ContributorsTab } from '../components/dashboard/ContributorsTab';
import { HealthTab } from '../components/dashboard/HealthTab';
import { ReportsTab } from '../components/dashboard/ReportsTab';
import { AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react';

export const DashboardPage = () => {
  const { activeTab, isLoading, error, refreshData, selectedRepo, clearSelection } = useRepo();

  // If no repository is selected, show neutral welcome landing waiting for input
  if (!selectedRepo) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <WelcomeLanding />
      </div>
    );
  }

  if (isLoading) {
    return <LoadingSpinner label={`Analyzing ${selectedRepo.fullName}...`} />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto">
        <div className="p-4 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-white mb-1">Failed to load analytics</h3>
        <p className="text-xs text-slate-400 mb-6 leading-relaxed">{error}</p>
        <div className="flex items-center space-x-3">
          <button
            onClick={clearSelection}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Pick Another Repo</span>
          </button>
          <button
            onClick={refreshData}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-xs font-bold text-white transition shadow-glow"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {activeTab === 'overview' && <OverviewTab />}
      {activeTab === 'commits' && <CommitsTab />}
      {activeTab === 'pullRequests' && <PullRequestsTab />}
      {activeTab === 'issues' && <IssuesTab />}
      {activeTab === 'contributors' && <ContributorsTab />}
      {activeTab === 'health' && <HealthTab />}
      {activeTab === 'reports' && <ReportsTab />}
    </div>
  );
};
