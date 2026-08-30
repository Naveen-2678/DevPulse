import React, { createContext, useContext, useState, useEffect } from 'react';
import { repoApi, analyticsApi } from '../api/endpoints';

const RepoContext = createContext();

export const RepoProvider = ({ children }) => {
  // Start with null to stay neutral and wait for user input on launch
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [popularRepos, setPopularRepos] = useState([]);
  const [bookmarks, setBookmarks] = useState(new Set());
  const [activeTab, setActiveTab] = useState('overview');
  const [analyticsData, setAnalyticsData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isAddRepoModalOpen, setIsAddRepoModalOpen] = useState(false);
  const [selectedContributor, setSelectedContributor] = useState(null);

  // Fetch popular repos and bookmarks on mount
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [popRes, bookRes] = await Promise.all([
          repoApi.getPopular(),
          repoApi.getBookmarks(),
        ]);
        if (popRes.data.success) {
          setPopularRepos(popRes.data.repositories);
        }
        if (bookRes.data.success) {
          setBookmarks(new Set(bookRes.data.bookmarks));
        }
      } catch (err) {
        console.warn('Failed to load initial repos:', err.message);
      }
    };
    fetchInitialData();
  }, []);

  // Fetch full analytics only when a repository is explicitly selected
  const loadAnalytics = async (owner, repo, refresh = false) => {
    if (!owner || !repo) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await analyticsApi.getFullAnalytics(owner, repo, refresh);
      if (res.data.success) {
        setAnalyticsData(res.data);
      } else {
        setError(res.data.message || 'Failed to load analytics');
      }
    } catch (err) {
      console.error('Analytics load error:', err);
      setError(err.response?.data?.message || err.message || 'Failed to load repository analytics');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (selectedRepo?.owner && selectedRepo?.name) {
      loadAnalytics(selectedRepo.owner, selectedRepo.name);
    } else {
      setAnalyticsData(null);
      setIsLoading(false);
    }
  }, [selectedRepo?.owner, selectedRepo?.name]);

  const selectRepository = (repo) => {
    if (!repo) {
      setSelectedRepo(null);
      setAnalyticsData(null);
      return;
    }

    if (typeof repo === 'string') {
      let cleaned = repo.trim().replace(/^https?:\/\/(www\.)?github\.com\//i, '').replace(/\.git$/i, '').replace(/^\/+|\/+$/g, '');
      const parts = cleaned.split('/');
      if (parts.length >= 2) {
        setSelectedRepo({
          owner: parts[0].trim(),
          name: parts[1].trim(),
          fullName: `${parts[0].trim()}/${parts[1].trim()}`,
        });
      }
    } else if (repo.owner && repo.name) {
      setSelectedRepo({
        owner: repo.owner,
        name: repo.name,
        fullName: repo.fullName || `${repo.owner}/${repo.name}`,
      });
    }
  };

  const clearSelection = () => {
    setSelectedRepo(null);
    setAnalyticsData(null);
    setError(null);
    setActiveTab('overview');
  };

  const toggleBookmark = async (fullName) => {
    try {
      const res = await repoApi.toggleBookmark(fullName);
      if (res.data.success) {
        setBookmarks(new Set(res.data.bookmarks));
      }
    } catch (err) {
      console.warn('Failed to toggle bookmark:', err.message);
    }
  };

  const refreshData = () => {
    if (selectedRepo?.owner && selectedRepo?.name) {
      loadAnalytics(selectedRepo.owner, selectedRepo.name, true);
    }
  };

  return (
    <RepoContext.Provider
      value={{
        selectedRepo,
        selectRepository,
        clearSelection,
        popularRepos,
        bookmarks,
        toggleBookmark,
        activeTab,
        setActiveTab,
        analyticsData,
        isLoading,
        error,
        refreshData,
        isAddRepoModalOpen,
        setIsAddRepoModalOpen,
        selectedContributor,
        setSelectedContributor,
      }}
    >
      {children}
    </RepoContext.Provider>
  );
};

export const useRepo = () => useContext(RepoContext);
