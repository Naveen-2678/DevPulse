import React from 'react';
import { useRepo } from '../context/RepoContext';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { OverviewTab } from '../components/dashboard/OverviewTab';
import { CommitsTab } from '../components/dashboard/CommitsTab';
import { PullRequestsTab } from '../components/dashboard/PullRequestsTab';
import { IssuesTab } from '../components/dashboard/IssuesTab';
import { ContributorsTab } from '../components/dashboard/ContributorsTab';
import { HealthTab } from '../components/dashboard/HealthTab';
import { ReportsTab } from '../components/dashboard/ReportsTab';
import { AlertCircle, RefreshCw } from 'lucide-react';

export const DashboardPage = () => {
  const { activeTab, isLoading, error, refreshData, selectedRepo } = useRepo();

  if (isLoading) {
    return <LoadingSpinner label={`Analyzing ${selectedRepo.fullName}...`} />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="p-4 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-white mb-1">Failed to load analytics</h3>
        <p className="text-xs text-slate-400 max-w-md mb-6">{error}</p>
        <button
          onClick={refreshData}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-xs font-bold text-white transition shadow-glow"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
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
