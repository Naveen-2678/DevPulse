import React, { useState } from 'react';
import { Plus, Github, Search, X, Check, ArrowRight } from 'lucide-react';
import { useRepo } from '../../context/RepoContext';
import { repoApi } from '../../api/endpoints';

export const AddRepoModal = () => {
  const { isAddRepoModalOpen, setIsAddRepoModalOpen, selectRepository, popularRepos } = useRepo();
  const [repoInput, setRepoInput] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [searchError, setSearchError] = useState('');

  if (!isAddRepoModalOpen) return null;

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!repoInput.trim()) return;

    setSearching(true);
    setSearchError('');
    try {
      const res = await repoApi.search(repoInput.trim());
      if (res.data.success && res.data.repositories.length > 0) {
        setSearchResults(res.data.repositories);
      } else {
        setSearchError('No repositories found for this query');
      }
    } catch (err) {
      setSearchError('Failed to search repositories');
    } finally {
      setSearching(false);
    }
  };

  const handleSelect = (repo) => {
    selectRepository(repo);
    setIsAddRepoModalOpen(false);
    setRepoInput('');
    setSearchResults([]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-xl">
        <button
          onClick={() => setIsAddRepoModalOpen(false)}
          className="absolute right-4 top-4 p-2 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-400">
            <Github className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Add / Search Repository</h3>
            <p className="text-xs text-slate-400">Analyze any public GitHub repository or organization</p>
          </div>
        </div>

        <form onSubmit={handleSearch} className="mb-4">
          <div className="flex space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="e.g. facebook/react, vercel/next.js, or keywords"
                value={repoInput}
                onChange={(e) => setRepoInput(e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-600 focus:border-brand-500 focus:outline-none"
                autoFocus
              />
            </div>
            <button
              type="submit"
              disabled={searching || !repoInput.trim()}
              className="px-4 rounded-xl bg-brand-600 hover:bg-brand-500 text-xs font-bold text-white transition disabled:opacity-50"
            >
              {searching ? 'Searching...' : 'Search'}
            </button>
          </div>
        </form>

        {searchError && (
          <p className="text-xs text-rose-400 mb-3">{searchError}</p>
        )}

        {/* Search Results */}
        {searchResults.length > 0 ? (
          <div className="mb-4 space-y-2 max-h-56 overflow-y-auto pr-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Search Results</p>
            {searchResults.map((repo) => (
              <div
                key={repo.fullName}
                onClick={() => handleSelect(repo)}
                className="flex items-center justify-between p-3 rounded-xl border border-slate-800 bg-slate-950/60 hover:border-brand-500/40 hover:bg-slate-800/80 cursor-pointer transition"
              >
                <div>
                  <h4 className="text-xs font-bold text-white">{repo.fullName}</h4>
                  <p className="text-[11px] text-slate-400 line-clamp-1">{repo.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] text-slate-400">★ {(repo.starsCount / 1000).toFixed(1)}k</span>
                  <ArrowRight className="h-3.5 w-3.5 text-brand-400" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">Suggested Repositories</p>
            <div className="grid grid-cols-2 gap-2">
              {popularRepos.map((repo) => (
                <button
                  key={repo.fullName}
                  onClick={() => handleSelect(repo)}
                  className="flex flex-col items-start p-3 rounded-xl border border-slate-800 bg-slate-950/40 hover:border-brand-500/30 hover:bg-slate-800/60 transition text-left"
                >
                  <span className="text-xs font-bold text-white">{repo.fullName}</span>
                  <span className="text-[10px] text-slate-500 mt-0.5">{repo.language} • ★ {(repo.starsCount / 1000).toFixed(1)}k</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
