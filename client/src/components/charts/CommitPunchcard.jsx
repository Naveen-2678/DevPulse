import React, { useState } from 'react';

export const CommitPunchcard = ({ punchcard = [] }) => {
  const [hoveredCell, setHoveredCell] = useState(null);

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const hours = Array.from({ length: 24 }, (_, i) => i);

  // Find max commit count for color scaling
  const maxCount = Math.max(1, ...punchcard.map((p) => p.commitCount || 0));

  const getCellData = (dayIndex, hour) => {
    return (
      punchcard.find((p) => p.dayIndex === dayIndex && p.hour === hour) || {
        day: days[dayIndex],
        dayIndex,
        hour,
        commitCount: 0,
      }
    );
  };

  const getColorClass = (count) => {
    if (count === 0) return 'bg-slate-800/40 border-slate-700/20';
    const ratio = count / maxCount;
    if (ratio < 0.25) return 'bg-brand-950 text-brand-300 border-brand-800/50';
    if (ratio < 0.5) return 'bg-brand-700 text-white border-brand-600';
    if (ratio < 0.75) return 'bg-brand-500 text-white border-brand-400 shadow-glow';
    return 'bg-cyan-400 text-slate-950 font-bold border-cyan-300 shadow-glow-cyan';
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-800/80 gap-2">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span>7x24 Commit Punchcard & Coding Rhythm</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300 font-normal border border-brand-500/30">
              Heatmap
            </span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Distribution of commits across day of week and hour of day (UTC)
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center space-x-2 text-[11px] text-slate-400">
          <span>Less</span>
          <div className="flex space-x-1">
            <span className="w-3.5 h-3.5 rounded bg-slate-800/40 border border-slate-700/30"></span>
            <span className="w-3.5 h-3.5 rounded bg-brand-950 border border-brand-800/50"></span>
            <span className="w-3.5 h-3.5 rounded bg-brand-700 border border-brand-600"></span>
            <span className="w-3.5 h-3.5 rounded bg-brand-500 border border-brand-400"></span>
            <span className="w-3.5 h-3.5 rounded bg-cyan-400 border border-cyan-300"></span>
          </div>
          <span>More</span>
        </div>
      </div>

      {/* Grid Table */}
      <div className="mt-4 overflow-x-auto">
        <div className="min-w-[640px]">
          {/* Hours Header */}
          <div className="grid grid-cols-[50px_repeat(24,1fr)] gap-1 text-[10px] font-mono text-slate-500 pb-2 text-center">
            <div></div>
            {hours.map((h) => (
              <div key={h}>{h % 3 === 0 ? `${h}h` : ''}</div>
            ))}
          </div>

          {/* Days Rows */}
          <div className="space-y-1.5">
            {days.map((dayName, dayIndex) => (
              <div key={dayName} className="grid grid-cols-[50px_repeat(24,1fr)] gap-1 items-center">
                <span className="text-xs font-semibold text-slate-400 text-right pr-3 font-mono">
                  {dayName}
                </span>

                {hours.map((hour) => {
                  const cell = getCellData(dayIndex, hour);
                  const colorClass = getColorClass(cell.commitCount);

                  return (
                    <div
                      key={hour}
                      onMouseEnter={() => setHoveredCell(cell)}
                      onMouseLeave={() => setHoveredCell(null)}
                      className={`h-5 rounded-md border flex items-center justify-center cursor-pointer transition-all duration-150 hover:scale-125 hover:z-10 ${colorClass}`}
                      title={`${cell.day} at ${cell.hour}:00 - ${cell.commitCount} commits`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hover Info Tooltip bar */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
        <div className="text-slate-400">
          {hoveredCell ? (
            <span className="text-slate-200">
              <strong className="text-white">{hoveredCell.day}</strong> at{' '}
              <strong className="text-brand-300">{hoveredCell.hour}:00</strong> recorded{' '}
              <strong className="text-cyan-400">{hoveredCell.commitCount} commits</strong>
            </span>
          ) : (
            <span className="italic text-slate-500">Hover over any cell to view detailed commit volume</span>
          )}
        </div>
        <div className="text-[11px] text-slate-500">
          Peak team activity concentrated during standard core hours
        </div>
      </div>
    </div>
  );
};
