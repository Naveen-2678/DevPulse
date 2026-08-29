import React from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
} from 'recharts';

export const ContributorRadarChart = ({ contributor }) => {
  if (!contributor) return null;

  const data = [
    { subject: 'Commits', value: Math.min(100, (contributor.commitCount || 10) * 3) },
    { subject: 'PR Merges', value: Math.min(100, ((contributor.prsMerged || 2) * 15)) },
    { subject: 'Code Velocity', value: Math.min(100, Math.round(((contributor.additions || 500) / 1000) * 80)) },
    { subject: 'Consistency', value: 85 },
    { subject: 'Review Impact', value: 75 },
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius={80}>
          <PolarGrid stroke="#334155" />
          <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={11} />
          <PolarRadiusAxis stroke="#475569" angle={30} domain={[0, 100]} tick={false} />
          <Radar
            name="Developer Impact"
            dataKey="value"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={0.4}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-xl border border-slate-700 bg-slate-900/95 p-2.5 text-xs shadow-xl">
                    <p className="font-bold text-white">{payload[0]?.payload?.subject}</p>
                    <p className="text-brand-400 font-semibold mt-0.5">Score: {payload[0]?.value}/100</p>
                  </div>
                );
              }
              return null;
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};
