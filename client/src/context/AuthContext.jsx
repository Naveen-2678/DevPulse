import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/endpoints';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('devpulse_github_token') || '');
  const [user, setUser] = useState(null);
  const [rateLimit, setRateLimit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const fetchRateLimits = async () => {
    try {
      const res = await authApi.getRateLimits();
      if (res.data.success) {
        setRateLimit(res.data.rateLimit);
      }
    } catch (e) {
      console.warn('Failed to fetch rate limits:', e.message);
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      setLoading(true);
      if (token) {
        try {
          const res = await authApi.verifyToken(token);
          if (res.data.success) {
            setUser(res.data.user);
            setRateLimit(res.data.rateLimit);
            setIsDemoMode(false);
          } else {
            setToken('');
            localStorage.removeItem('devpulse_github_token');
          }
        } catch (err) {
          console.warn('Token validation failed, enabling demo mode:', err.message);
          setIsDemoMode(true);
          setUser({
            login: 'demo-developer',
            name: 'Demo Engineer',
            avatar_url: 'https://avatars.githubusercontent.com/u/9919?v=4',
            isDemo: true,
          });
        }
      } else {
        setIsDemoMode(true);
        setUser({
          login: 'demo-developer',
          name: 'Demo Engineer',
          avatar_url: 'https://avatars.githubusercontent.com/u/9919?v=4',
          isDemo: true,
        });
        fetchRateLimits();
      }
      setLoading(false);
    };

    initAuth();
  }, [token]);

  const loginWithToken = async (newToken) => {
    const res = await authApi.verifyToken(newToken);
    if (res.data.success) {
      setToken(newToken);
      localStorage.setItem('devpulse_github_token', newToken);
      setUser(res.data.user);
      setRateLimit(res.data.rateLimit);
      setIsDemoMode(false);
      return { success: true };
    }
    return { success: false, message: res.data.message };
  };

  const logout = () => {
    setToken('');
    localStorage.removeItem('devpulse_github_token');
    setIsDemoMode(true);
    setUser({
      login: 'demo-developer',
      name: 'Demo Engineer',
      avatar_url: 'https://avatars.githubusercontent.com/u/9919?v=4',
      isDemo: true,
    });
    fetchRateLimits();
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        rateLimit,
        loading,
        isDemoMode,
        isAuthModalOpen,
        setIsAuthModalOpen,
        loginWithToken,
        logout,
        fetchRateLimits,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
