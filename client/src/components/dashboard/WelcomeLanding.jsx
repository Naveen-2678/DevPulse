import React, { useState } from 'react';
import {
  Search,
  Github,
  ArrowRight,
  ShieldCheck,
  Zap,
  GitPullRequest,
  AlertCircle,
  Users,
  FileText,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useRepo } from '../../context/RepoContext';
import { repoApi } from '../../api/endpoints';

export const WelcomeLanding = () => {
  const { selectRepository, popularRepos } = useRepo();
  const [searchInput, setSearchInput] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [searchError, setSearchError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    const trimmed = searchInput.trim();

    // If it's already an owner/repo or github url format, select directly
    if (trimmed.includes('/') && !trimmed.includes(' ')) {
      selectRepository(trimmed);
      return;
    }

    setSearching(true);
    setSearchError('');
    try {
      const res = await repoApi.search(trimmed);
      if (res.data.success && res.data.repositories.length > 0) {
        setSearchResults(res.data.repositories);
      } else {
        setSearchError(`No repositories found matching "${trimmed}". Try entering owner/repo format.`);
      }
    } catch (err) {
      setSearchError('Search failed. Try entering owner/repo format (e.g. facebook/react).');
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 sm:py-12 space-y-12 animate-in fade-in duration-500">
      
      {/* Hero Section */}
      <div className="text-center space-y-4 relative">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold shadow-glow mb-2">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span>Next-Gen Repository Intelligence Platform</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight max-w-3xl mx-auto leading-tight">
          Analyze Engineering Velocity & <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-indigo-300 to-cyan-400">Repository Health</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Enter any public GitHub repository or URL to generate deep insights into commit cadence, pull request turnaround speed, issue MTTR, and developer productivity.
        </p>

        {/* Big Search Input */}
        <div className="max-w-2xl mx-auto pt-4">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <div className="relative w-full">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-500" />
              <input
                type="text"
                placeholder="Enter repository (e.g. facebook/react, vercel/next.js, or full URL)..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  if (searchResults.length > 0) setSearchResults([]);
                }}
                className="w-full rounded-2xl border border-slate-800 bg-slate-900/90 py-3.5 pl-12 pr-28 text-sm text-white placeholder-slate-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 shadow-2xl backdrop-blur-xl transition"
                autoFocus
              />
            </div>
            <button
              type="submit"
              disabled={searching || !searchInput.trim()}
              className="absolute right-2 top-2 bottom-2 px-5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-xs font-bold text-white shadow-glow transition disabled:opacity-50 flex items-center space-x-1.5"
            >
              <span>{searching ? 'Analyzing...' : 'Analyze'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {searchError && (
            <p className="text-xs text-rose-400 mt-2.5 text-center">{searchError}</p>
          )}

          {/* Search Dropdown / Results */}
          {searchResults.length > 0 && (
            <div className="mt-3 p-3 rounded-2xl border border-slate-800 bg-slate-900/95 shadow-2xl space-y-2 text-left animate-in fade-in">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2">Matching Repositories</p>
              <div className="max-h-60 overflow-y-auto space-y-1">
                {searchResults.map((repo) => (
                  <div
                    key={repo.fullName}
                    onClick={() => selectRepository(repo)}
                    className="flex items-center justify-between p-3 rounded-xl border border-slate-800/80 bg-slate-950/60 hover:border-brand-500/40 hover:bg-slate-800/80 cursor-pointer transition"
                  >
                    <div>
                      <h4 className="text-xs font-bold text-white flex items-center gap-2">
                        <Github className="w-3.5 h-3.5 text-brand-400" />
                        <span>{repo.fullName}</span>
                      </h4>
                      <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{repo.description}</p>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-slate-400 shrink-0">
                      <span>★ {(repo.starsCount / 1000).toFixed(1)}k</span>
                      <ArrowRight className="w-4 h-4 text-brand-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Popular Repositories Quick-Pick */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            <Github className="w-4 h-4 text-brand-400" />
            <span>Or explore a popular open-source repository</span>
          </div>
          <span className="text-[11px] text-slate-500">1-click instant audit</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popularRepos.map((repo) => (
            <div
              key={repo.fullName}
              onClick={() => selectRepository(repo)}
              className="group relative rounded-2xl border border-slate-800 bg-slate-900/60 p-5 backdrop-blur-md hover:border-brand-500/50 hover:bg-slate-800/80 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-500/10 text-brand-300 border border-brand-500/20 font-mono">
                    {repo.language || 'Code'}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">★ {(repo.starsCount / 1000).toFixed(1)}k</span>
                </div>
                <h3 className="text-sm font-bold text-white mt-2.5 group-hover:text-brand-300 transition">
                  {repo.fullName}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {repo.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-brand-400 font-semibold">
                <span>View Analytics</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Analytics Capabilities Highlights Grid */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Zap className="w-4 h-4 text-cyan-400" />
          <span>Core Analytics Capabilities</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 w-fit mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">0–100 Repository Health Score</h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Algorithmic scoring across commit freshness, review latency, MTTR, and repository hygiene standards.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 w-fit mb-3">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">7x24 Punchcard & Churn Heatmap</h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Discover engineering rhythms, peak commit hours, lines added vs. deleted, and net codebase growth.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 w-fit mb-3">
              <GitPullRequest className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">PR Review & MTTR Velocity</h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Measure turnaround latency, PR size correlation, and issue resolution lifecycle metrics in real time.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
