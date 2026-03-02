'use client';

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from 'recharts';
import { Habit, DailyEntry } from '@/types';
import { formatDisplayDate, wakeTimeToDecimal } from '@/lib/utils';

interface AnalyticsChartsProps {
  habits: Habit[];
  entries: DailyEntry[];
}

const C = {
  orange: '#FF6B00',
  orangeMid: '#FF9500',
  grid: 'rgba(255,255,255,0.04)',
  text: 'rgba(255,255,255,0.3)',
  radar: 'rgba(255,107,0,0.18)',
};

const tooltipStyle = {
  contentStyle: {
    background: '#1a1a1f',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 12,
    color: '#fff',
    fontSize: 12,
    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
  },
  labelStyle: { color: 'rgba(255,255,255,0.45)', fontSize: 11 },
  cursor: { fill: 'rgba(255,255,255,0.03)' },
};

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card-dark rounded-3xl p-5 space-y-4">
      <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[rgba(255,255,255,0.35)]">
        {title}
      </p>
      {children}
    </div>
  );
}

export default function AnalyticsCharts({ habits, entries }: AnalyticsChartsProps) {
  if (entries.length === 0) {
    return (
      <div className="card-dark rounded-3xl p-12 text-center">
        <p className="text-[rgba(255,255,255,0.2)] text-sm">
          No data yet. Start checking in daily.
        </p>
      </div>
    );
  }

  // -- Habit completion rate --
  const habitCompletionData = habits.map((habit) => {
    const completed = entries.filter((e) => e.habitResults?.[habit.id]).length;
    const rate = entries.length > 0 ? Math.round((completed / entries.length) * 100) : 0;
    return { name: habit.name.length > 10 ? habit.name.slice(0, 10) + '…' : habit.name, rate };
  });

  // -- Wake-up time trend (last 30 days) --
  const wakeTrendData = [...entries]
    .slice(0, 30)
    .reverse()
    .filter((e) => e.wakeTime)
    .map((e) => ({
      date: formatDisplayDate(e.date),
      time: parseFloat(wakeTimeToDecimal(e.wakeTime).toFixed(2)),
    }));

  // -- Weekly discipline score --
  const weeklyData: { week: string; score: number }[] = [];
  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  let chunk: DailyEntry[] = [];
  let weekNum = 1;
  for (let i = 0; i < sorted.length; i++) {
    chunk.push(sorted[i]);
    if (chunk.length === 7 || i === sorted.length - 1) {
      const avg = Math.round(chunk.reduce((s, e) => s + (e.disciplineScore ?? 0), 0) / chunk.length);
      weeklyData.push({ week: `W${weekNum}`, score: avg });
      weekNum++;
      chunk = [];
    }
  }

  // -- Radar chart --
  const avg = (arr: number[]) =>
    arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0;

  const avgMood = avg(entries.map((e) => e.mood ?? 0));
  const avgEnergy = avg(entries.map((e) => e.energy ?? 0));
  const avgScore = avg(entries.map((e) => e.disciplineScore ?? 0));

  const earlyWakes = entries.filter((e) => {
    if (!e.wakeTime) return false;
    return parseInt(e.wakeTime.split(':')[0]) < 7;
  }).length;
  const wakeScore = entries.length ? Math.round((earlyWakes / entries.length) * 10) : 0;

  const completedPerEntry = entries.map((e) => {
    if (!habits.length) return 0;
    const done = habits.filter((h) => e.habitResults?.[h.id]).length;
    return (done / habits.length) * 10;
  });
  const habitScore = avg(completedPerEntry);

  const radarData = [
    { subject: 'Mood', value: avgMood, fullMark: 10 },
    { subject: 'Energy', value: avgEnergy, fullMark: 10 },
    { subject: 'Habits', value: habitScore, fullMark: 10 },
    { subject: 'Wake', value: wakeScore, fullMark: 10 },
    { subject: 'Score', value: Math.round(avgScore / 10), fullMark: 10 },
  ];

  return (
    <div className="space-y-4">
      {/* Orange gradient defs — rendered once invisibly */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="orangeBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF9500" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
          <linearGradient id="orangeLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FF9500" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
        </defs>
      </svg>

      {/* Habit completion rate */}
      {habitCompletionData.length > 0 && (
        <ChartCard title="Habit Completion Rate">
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={habitCompletionData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
              <CartesianGrid stroke={C.grid} vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: C.text, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: C.text, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip {...tooltipStyle} formatter={(v) => [`${v}%`, 'Rate']} />
              <Bar dataKey="rate" maxBarSize={28} radius={[6, 6, 0, 0]}>
                {habitCompletionData.map((_, i) => (
                  <Cell key={i} fill="url(#orangeBar)" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      )}

      {/* Wake-up time trend */}
      {wakeTrendData.length > 1 && (
        <ChartCard title="Wake-Up Trend">
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={wakeTrendData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
              <CartesianGrid stroke={C.grid} vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fill: C.text, fontSize: 9 }}
                axisLine={false}
                tickLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                domain={[4, 10]}
                tick={{ fill: C.text, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}h`}
              />
              <Tooltip
                {...tooltipStyle}
                formatter={(v: number) => {
                  const h = Math.floor(v);
                  const m = Math.round((v - h) * 60);
                  return [`${h}:${m.toString().padStart(2, '0')}`, 'Wake'];
                }}
              />
              <Line
                type="monotone"
                dataKey="time"
                stroke={C.orange}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: C.orange, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      )}

      {/* Weekly discipline score */}
      {weeklyData.length > 0 && (
        <ChartCard title="Weekly Discipline Score">
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={weeklyData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
              <CartesianGrid stroke={C.grid} vertical={false} />
              <XAxis
                dataKey="week"
                tick={{ fill: C.text, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: C.text, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip {...tooltipStyle} formatter={(v) => [`${v}%`, 'Avg Score']} />
              <Line
                type="monotone"
                dataKey="score"
                stroke={C.orangeMid}
                strokeWidth={2}
                dot={{ fill: C.orangeMid, r: 3, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: C.orange, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      )}

      {/* Radar chart */}
      <ChartCard title="Discipline Dimensions">
        <ResponsiveContainer width="100%" height={220}>
          <RadarChart data={radarData} margin={{ top: 0, right: 16, left: 16, bottom: 0 }}>
            <PolarGrid stroke="rgba(255,255,255,0.06)" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: C.text, fontSize: 11 }}
            />
            <Radar
              name="You"
              dataKey="value"
              stroke={C.orange}
              fill={C.orange}
              fillOpacity={0.18}
              strokeWidth={2}
            />
            <Tooltip {...tooltipStyle} formatter={(v) => [v, 'Score']} />
          </RadarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
