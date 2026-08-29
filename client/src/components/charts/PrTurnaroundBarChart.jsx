import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';

export const PrTurnaroundBarChart = ({ sizeBreakdown = { small: 12, medium: 18, large: 5 } }) => {
  const data = [
    { category: 'Small (<100 LOC)', count: sizeBreakdown.small || 0, avgHours: 14, color: '#10b981' },
    { category: 'Medium (100-500 LOC)', count: sizeBreakdown.medium || 0, avgHours: 32, color: '#6366f1' },
    { category: 'Large (>500 LOC)', count: sizeBreakdown.large || 0, avgHours: 68, color: '#f59e0b' },
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis
            dataKey="category"
            stroke="#64748b"
            fontSize={11}
            tickLine={false}
            axisLine={{ stroke: '#334155' }}
          />
          <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const item = payload[0].payload;
                return (
                  <div className="rounded-xl border border-slate-700 bg-slate-900/95 p-3 shadow-xl backdrop-blur-md text-xs">
                    <p className="font-bold text-white mb-1">{item.category}</p>
                    <p className="text-slate-300">Total PRs: <strong className="text-white">{item.count}</strong></p>
                    <p className="text-brand-400 font-semibold">Avg Turnaround: ~{item.avgHours}h</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="count" radius={[6, 6, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
