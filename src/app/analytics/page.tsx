'use client';

import AuthGuard from '@/components/auth/AuthGuard';
import AppLayout from '@/components/layout/AppLayout';
import AnalyticsCharts from '@/components/analytics/AnalyticsCharts';
import { useAuth } from '@/contexts/AuthContext';
import { useHabits } from '@/hooks/useHabits';
import { useDailyEntries } from '@/hooks/useDailyEntries';
import { Skeleton } from '@/components/ui/skeleton';

export default function AnalyticsPage() {
  return (
    <AuthGuard>
      <AppLayout>
        <AnalyticsContent />
      </AppLayout>
    </AuthGuard>
  );
}

function AnalyticsContent() {
  const { user } = useAuth();
  const { habits, loading: habitsLoading } = useHabits(user?.uid);
  const { entries, loading: entriesLoading } = useDailyEntries(user?.uid);
  const loading = habitsLoading || entriesLoading;

  const avgScore =
    entries.length > 0
      ? Math.round(entries.slice(0, 30).reduce((s, e) => s + (e.disciplineScore ?? 0), 0) / Math.min(entries.length, 30))
      : 0;

  return (
    <div className="px-4 pt-safe pb-nav animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-white font-black text-[28px] tracking-tighter">Analytics</h1>
        <p className="text-[rgba(255,255,255,0.35)] text-sm mt-0.5">Patterns reveal the truth</p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-52 rounded-3xl" />
          ))}
        </div>
      ) : (
        <>
          {/* Summary chips */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: 'Entries', value: entries.length },
              { label: '30-Day Avg', value: avgScore ? `${avgScore}%` : '—' },
              { label: 'Habits', value: habits.length },
            ].map(({ label, value }) => (
              <div key={label} className="card-dark rounded-2xl p-4 text-center">
                <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[rgba(255,255,255,0.35)] mb-1">
                  {label}
                </p>
                <p className="text-white font-bold text-xl">{value}</p>
              </div>
            ))}
          </div>

          <AnalyticsCharts habits={habits} entries={entries} />
        </>
      )}
    </div>
  );
}
