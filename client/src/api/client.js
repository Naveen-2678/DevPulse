import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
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
