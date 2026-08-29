import React from 'react';
import { Zap, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const RateLimitBadge = () => {
  const { rateLimit, isDemoMode, setIsAuthModalOpen } = useAuth();

  if (isDemoMode) {
    return (
      <button
        onClick={() => setIsAuthModalOpen(true)}
        className="flex items-center space-x-1.5 px-2.5 py-1 text-xs font-medium rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition"
        title="Running in Demo Mode. Click to connect GitHub PAT for live rates"
      >
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
        <span>Demo Mode</span>
      </button>
    );
  }

  if (!rateLimit) return null;

  const percentage = Math.round((rateLimit.remaining / rateLimit.limit) * 100);
  const isLow = percentage < 20;

  return (
    <div
      className={`flex items-center space-x-1.5 px-2.5 py-1 text-xs font-medium rounded-full border transition ${
        isLow
          ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
      }`}
      title={`GitHub API: ${rateLimit.remaining} / ${rateLimit.limit} requests remaining`}
    >
      <Zap className="w-3.5 h-3.5" />
      <span>{rateLimit.remaining} reqs left</span>
    </div>
  );
};
