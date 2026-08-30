import axios from 'axios';

let rawBase = import.meta.env.VITE_API_URL || '/api';
rawBase = rawBase.trim();

// If rawBase is a full URL, ensure proper formatting
if (rawBase.startsWith('http://') || rawBase.startsWith('https://')) {
  rawBase = rawBase.replace(/\/+$/, ''); // strip trailing slash
  if (!rawBase.endsWith('/api')) {
    rawBase = `${rawBase}/api`;
  }
}

const api = axios.create({
  baseURL: rawBase,
  timeout: 25000,
});

// Interceptor to inject GitHub token if present in localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('devpulse_github_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
