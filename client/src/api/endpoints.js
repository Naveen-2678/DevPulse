import api from './client';

const API_BASE = import.meta.env.VITE_API_URL || '';

export const authApi = {
  verifyToken: (token) => api.post('/auth/verify-token', { token }),
  getRateLimits: () => api.get('/auth/rate-limits'),
  getDemoUser: () => api.get('/auth/demo-user'),
};

export const repoApi = {
  getPopular: () => api.get('/repos/popular'),
  search: (q) => api.get(`/repos/search?q=${encodeURIComponent(q)}`),
  getBookmarks: () => api.get('/repos/bookmarks'),
  toggleBookmark: (fullName) => api.post('/repos/bookmarks/toggle', { fullName }),
};

export const analyticsApi = {
  getFullAnalytics: (owner, repo, refresh = false) =>
    api.get(`/analytics/${owner}/${repo}${refresh ? '?refresh=true' : ''}`),
  getHealth: (owner, repo) => api.get(`/analytics/${owner}/${repo}/health`),
  getPunchcard: (owner, repo) => api.get(`/analytics/${owner}/${repo}/punchcard`),
};

export const contributorApi = {
  getContributors: (owner, repo) => api.get(`/contributors/${owner}/${repo}`),
  getProfile: (owner, repo, username) => api.get(`/contributors/${owner}/${repo}/${username}`),
};

export const reportApi = {
  generateReport: (owner, repo, type) => api.post('/reports/generate', { owner, repo, type }),
  getReports: () => api.get('/reports'),
  exportUrl: (owner, repo, format = 'json', dataType = 'report', reportType = 'weekly_digest') => {
    const base = API_BASE ? API_BASE : '/api';
    return `${base}/reports/export?owner=${owner}&repo=${repo}&format=${format}&dataType=${dataType}&reportType=${reportType}`;
  },
};
