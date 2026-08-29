import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';

export const CodeChurnChart = ({ data = [] }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const additions = payload.find((p) => p.dataKey === 'additions')?.value || 0;
      const deletions = payload.find((p) => p.dataKey === 'deletions')?.value || 0;
      const net = additions - deletions;

      return (
        <div className="rounded-xl border border-slate-700 bg-slate-900/95 p-3 shadow-xl backdrop-blur-md text-xs">
          <p className="font-bold text-white mb-1.5">{label}</p>
          <div className="space-y-1">
            <p className="text-emerald-400 font-semibold flex items-center justify-between gap-3">
              <span>Additions:</span>
              <span>+{additions}</span>
            </p>
            <p className="text-rose-400 font-semibold flex items-center justify-between gap-3">
              <span>Deletions:</span>
              <span>-{deletions}</span>
            </p>
            <p className="text-cyan-400 font-semibold flex items-center justify-between gap-3 border-t border-slate-800 pt-1">
              <span>Net Change:</span>
              <span>{net >= 0 ? `+${net}` : net}</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
          <Legend
            wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }}
            formatter={(value) => <span className="text-slate-300 font-medium capitalize">{value}</span>}
          />
          <Bar dataKey="additions" fill="#10b981" radius={[4, 4, 0, 0]} name="Additions" />
          <Bar dataKey="deletions" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Deletions" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
