'use client';

import { DailyEntry } from '@/types';
import { calculateStreak } from '@/lib/utils';

interface DisciplineStatsProps {
  todayEntry?: DailyEntry;
  entries: DailyEntry[];
}

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  highlight?: boolean;
}

function StatCard({ label, value, sub, highlight }: StatCardProps) {
  return (
    <div className="border border-[#2a2a2a] p-5 space-y-1">
      <p className="text-[10px] tracking-widest uppercase text-[#4a4a4a]">{label}</p>
      <p className={`text-3xl font-mono ${highlight ? 'text-[#c9a84c]' : 'text-[#f5f5f0]'}`}>
        {value}
      </p>
      {sub && <p className="text-[10px] text-[#3a3a3a] tracking-wide">{sub}</p>}
    </div>
  );
}

export default function DisciplineStats({ todayEntry, entries }: DisciplineStatsProps) {
  const { current, longest } = calculateStreak(entries);

  const avgScore =
    entries.length > 0
      ? Math.round(entries.slice(0, 30).reduce((sum, e) => sum + (e.disciplineScore ?? 0), 0) / Math.min(entries.length, 30))
      : 0;

  const todayScore = todayEntry?.disciplineScore ?? null;

  return (
    <div className="space-y-3">
      <h2 className="text-xs tracking-widest uppercase text-[#9ca3af]">Discipline Metrics</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          label="Today"
          value={todayScore !== null ? todayScore : '—'}
          sub={todayScore !== null ? 'discipline score' : 'no entry yet'}
          highlight={todayScore !== null}
        />
        <StatCard
          label="Current Streak"
          value={current}
          sub={current === 1 ? 'day' : 'days'}
        />
        <StatCard
          label="Longest Streak"
          value={longest}
          sub={longest === 1 ? 'day' : 'days'}
        />
        <StatCard
          label="30-Day Avg"
          value={avgScore || '—'}
          sub={avgScore ? 'avg score' : 'not enough data'}
        />
      </div>

      {/* Score bar */}
      {todayScore !== null && (
        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-[10px] text-[#4a4a4a]">
            <span>0</span>
            <span className="text-[#c9a84c]">Score: {todayScore}/100</span>
            <span>100</span>
          </div>
          <div className="h-1 bg-[#1a1a1a] w-full">
            <div
              className="h-full bg-[#c9a84c] transition-all duration-1000 ease-out"
              style={{ width: `${todayScore}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
