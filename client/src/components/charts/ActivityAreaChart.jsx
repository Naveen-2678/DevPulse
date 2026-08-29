import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

export const ActivityAreaChart = ({ data = [] }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-slate-700 bg-slate-900/95 p-3 shadow-xl backdrop-blur-md text-xs">
          <p className="font-bold text-white mb-1.5">{label}</p>
          <div className="space-y-1">
            <p className="text-brand-400 font-semibold flex items-center justify-between gap-3">
              <span>Commits:</span>
              <span>{payload[0]?.value}</span>
            </p>
            {payload[1] && (
              <p className="text-emerald-400 font-semibold flex items-center justify-between gap-3">
                <span>Additions:</span>
                <span>+{payload[1]?.value}</span>
              </p>
            )}
            {payload[2] && (
              <p className="text-rose-400 font-semibold flex items-center justify-between gap-3">
                <span>Deletions:</span>
                <span>-{payload[2]?.value}</span>
              </p>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="commitGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis
            dataKey="displayDate"
            stroke="#64748b"
            fontSize={11}
            tickLine={false}
            axisLine={{ stroke: '#334155' }}
          />
          <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="commitCount"
            stroke="#818cf8"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#commitGrad)"
            name="Commits"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
