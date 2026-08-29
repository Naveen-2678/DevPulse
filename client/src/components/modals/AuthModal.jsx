import React, { useState } from 'react';
import { Key, Shield, CheckCircle, AlertCircle, X, ExternalLink } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AuthModal = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, token, user, isDemoMode, loginWithToken, logout } = useAuth();
  const [inputToken, setInputToken] = useState(token || '');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSave = async (e) => {
    e.preventDefault();
    if (!inputToken.trim()) {
      setErrorMessage('Please enter a GitHub Personal Access Token');
      return;
    }

    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const res = await loginWithToken(inputToken.trim());
      if (res.success) {
        setSuccessMessage('GitHub token successfully authenticated!');
        setTimeout(() => {
          setIsAuthModalOpen(false);
        }, 1200);
      } else {
        setErrorMessage(res.message || 'Authentication failed. Please check your token.');
      }
    } catch (err) {
      setErrorMessage('Network or validation error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-xl">
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute right-4 top-4 p-2 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-400">
            <Key className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">GitHub Authentication</h3>
            <p className="text-xs text-slate-400">Connect Personal Access Token (PAT) or use Demo Mode</p>
          </div>
        </div>

        {errorMessage && (
          <div className="mb-4 flex items-center space-x-2 rounded-xl bg-rose-500/10 border border-rose-500/30 p-3 text-xs text-rose-400">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-4 flex items-center space-x-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs text-emerald-400">
            <CheckCircle className="h-4 w-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Personal Access Token (classic or fine-grained)
            </label>
            <input
              type="password"
              placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
              value={inputToken}
              onChange={(e) => setInputToken(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:border-brand-500 focus:outline-none"
            />
            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
              <span>Required scopes: <code className="text-brand-300">repo</code> (or public_repo)</span>
              <a
                href="https://github.com/settings/tokens"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-1 text-brand-400 hover:underline"
              >
                <span>Generate Token</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="flex space-x-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 py-2.5 text-xs font-bold text-white shadow-glow hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? 'Verifying Token...' : 'Connect GitHub PAT'}
            </button>

            {!isDemoMode && (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setIsAuthModalOpen(false);
                }}
                className="px-4 rounded-xl border border-rose-500/30 bg-rose-500/10 text-xs font-bold text-rose-400 hover:bg-rose-500/20 transition"
              >
                Disconnect
              </button>
            )}
          </div>
        </form>

        <div className="mt-6 border-t border-slate-800/80 pt-4 flex items-center space-x-2 text-[11px] text-slate-400">
          <Shield className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>Tokens are stored only in your browser local session and never logged.</span>
        </div>
      </div>
    </div>
  );
};
