import React from 'react';

export const LoadingSpinner = ({ label = 'Syncing repository analytics...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div className="relative w-16 h-16 mb-4">
        <div className="absolute inset-0 rounded-full border-4 border-slate-700/40"></div>
        <div className="absolute inset-0 rounded-full border-4 border-brand-500 border-t-transparent animate-spin"></div>
        <div className="absolute inset-3 rounded-full border-2 border-cyan-400 border-b-transparent animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
      </div>
      <p className="text-sm font-medium text-slate-300 animate-pulse">{label}</p>
      <p className="text-xs text-slate-500 mt-1">Crunching commits, pull requests, and health metrics</p>
    </div>
  );
};
