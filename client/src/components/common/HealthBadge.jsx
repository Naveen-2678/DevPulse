import React from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const HealthBadge = ({ score, grade, size = 'md' }) => {
  const getBadgeStyle = (val) => {
    if (val >= 90) return { bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30', label: 'Optimal' };
    if (val >= 80) return { bg: 'bg-teal-500/10 text-teal-400 border-teal-500/30', label: 'Strong' };
    if (val >= 70) return { bg: 'bg-blue-500/10 text-blue-400 border-blue-500/30', label: 'Healthy' };
    if (val >= 60) return { bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30', label: 'Moderate' };
    return { bg: 'bg-rose-500/10 text-rose-400 border-rose-500/30', label: 'At Risk' };
  };

  const style = getBadgeStyle(score);

  if (size === 'sm') {
    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-xs font-semibold border ${style.bg}`}>
        <span>{grade || `${score}/100`}</span>
      </span>
    );
  }

  return (
    <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold border ${style.bg}`}>
      <span className="w-2 h-2 rounded-full bg-current animate-pulse"></span>
      <span>Health {score}/100</span>
      <span className="opacity-60">|</span>
      <span>Grade {grade}</span>
    </div>
  );
};
