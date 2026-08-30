import React, { useState, useRef, useEffect } from 'react';
import {
  Activity,
  Search,
  Plus,
  Bookmark,
  BookmarkCheck,
  RefreshCw,
  Sun,
  Moon,
  Github,
  ChevronDown,
  Sparkles,
  ExternalLink,
  Home,
} from 'lucide-react';
import { useRepo } from '../../context/RepoContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { RateLimitBadge } from './RateLimitBadge';
import { HealthBadge } from './HealthBadge';

export const Navbar = () => {
  const {
    selectedRepo,
    selectRepository,
    clearSelection,
    popularRepos,
    bookmarks,
    toggleBookmark,
    refreshData,
    isLoading,
    setIsAddRepoModalOpen,
    analyticsData,
  } = useRepo();

  const { user, isDemoMode, setIsAuthModalOpen } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef(null);

  const isBookmarked = selectedRepo ? bookmarks.has(selectedRepo.fullName) : false;

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredRepos = popularRepos.filter((r) =>
    r.fullName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#0B0F19]/90 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left: Brand Logo & Repo Selector */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          <div
            onClick={clearSelection}
            className="flex items-center space-x-3 cursor-pointer select-none group"
            title="Return to Home / Search"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-500 shadow-glow group-hover:scale-105 transition">
              <Activity className="h-6 w-6 text-white animate-pulse" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                Dev<span className="text-brand-400">Pulse</span>
                <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-brand-500/20 text-brand-300 rounded border border-brand-500/30">v1.0</span>
              </span>
            </div>
          </div>

          <div className="hidden h-6 w-px bg-slate-800 md:block" />

          {/* Repo Selector Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center space-x-2.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-sm font-medium text-slate-200 hover:border-slate-700 hover:bg-slate-800/90 transition shadow-inner"
            >
              <Github className="h-4 w-4 text-brand-400" />
              <span className="font-semibold text-white">
                {selectedRepo ? selectedRepo.fullName : 'Search or Pick Repo...'}
              </span>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>

            {isDropdownOpen && (
              <div className="absolute left-0 mt-2 w-80 rounded-2xl border border-slate-800 bg-slate-900/95 p-3 shadow-2xl backdrop-blur-xl z-50 animate-in fade-in slide-in-from-top-2">
                <div className="relative mb-2">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search or pick repository..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950/80 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-brand-500 focus:outline-none"
                    autoFocus
                  />
                </div>

                <div className="max-h-60 overflow-y-auto space-y-1">
                  <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Featured Repositories
                  </div>
                  {filteredRepos.map((repo) => (
                    <button
                      key={repo.fullName}
                      onClick={() => {
                        selectRepository(repo);
                        setIsDropdownOpen(false);
                        setSearchQuery('');
                      }}
                      className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition ${
                        selectedRepo?.fullName === repo.fullName
                          ? 'bg-brand-500/20 text-brand-300 font-semibold border border-brand-500/30'
                          : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                      }`}
                    >
                      <div className="flex flex-col">
                        <span>{repo.fullName}</span>
                        <span className="text-[10px] text-slate-500">{repo.language}</span>
                      </div>
                      <span className="text-[10px] text-slate-400">★ {(repo.starsCount / 1000).toFixed(1)}k</span>
                    </button>
                  ))}
                </div>

                <div className="mt-2 border-t border-slate-800/80 pt-2 space-y-1">
                  <button
                    onClick={() => {
                      setIsDropdownOpen(false);
                      setIsAddRepoModalOpen(true);
                    }}
                    className="flex w-full items-center justify-center space-x-1.5 rounded-lg bg-brand-600/20 py-2 text-xs font-semibold text-brand-300 hover:bg-brand-600/30 transition border border-brand-500/30"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Analyze Custom Repository</span>
                  </button>

                  {selectedRepo && (
                    <button
                      onClick={() => {
                        clearSelection();
                        setIsDropdownOpen(false);
                      }}
                      className="flex w-full items-center justify-center space-x-1.5 rounded-lg py-1.5 text-xs text-slate-400 hover:text-slate-200 transition"
                    >
                      <Home className="h-3 w-3" />
                      <span>Back to Welcome Screen</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Bookmark & Refresh Buttons (Active when a repo is loaded) */}
          {selectedRepo && (
            <>
              <button
                onClick={() => toggleBookmark(selectedRepo.fullName)}
                className={`p-2 rounded-xl border transition ${
                  isBookmarked
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
                }`}
                title={isBookmarked ? 'Bookmarked repository' : 'Bookmark this repository'}
              >
                {isBookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
              </button>

              <button
                onClick={refreshData}
                disabled={isLoading}
                className="p-2 rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:border-slate-700 transition"
                title="Refresh repository analytics"
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin text-brand-400' : ''}`} />
              </button>
            </>
          )}
        </div>

        {/* Right: Health Badge, Rate Limits, Theme, Auth */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {analyticsData?.health && (
            <div className="hidden lg:block">
              <HealthBadge score={analyticsData.health.totalScore} grade={analyticsData.health.grade} />
            </div>
          )}

          <RateLimitBadge />

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200 transition"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-brand-400" />}
          </button>

          {/* Auth / Profile Button */}
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="flex items-center space-x-2 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-brand-500/40 hover:bg-slate-800 transition"
          >
            <img
              src={user?.avatar_url || 'https://avatars.githubusercontent.com/u/9919?v=4'}
              alt={user?.login || 'User'}
              className="h-6 w-6 rounded-full border border-brand-500/30"
            />
            <span className="hidden sm:inline font-semibold">{user?.name || user?.login || 'Connect GitHub'}</span>
          </button>
        </div>

      </div>
    </header>
  );
};
