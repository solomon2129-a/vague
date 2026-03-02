'use client';

import { useState, useMemo } from 'react';
import { format } from 'date-fns';
import { Plus, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import AuthGuard from '@/components/auth/AuthGuard';
import AppLayout from '@/components/layout/AppLayout';
import MissionCard from '@/components/dashboard/MissionCard';
import DailyHabitCard from '@/components/dashboard/DailyHabitCard';
import CheckInSheet from '@/components/dashboard/CheckInSheet';
import { HomeSkeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/contexts/AuthContext';
import { useHabits } from '@/hooks/useHabits';
import { useDailyEntries } from '@/hooks/useDailyEntries';
import { useUserProfile } from '@/hooks/useUserProfile';
import { getHabitStreak, getTodayString } from '@/lib/utils';
import { DailyEntry } from '@/types';

export default function DashboardPage() {
  return (
    <AuthGuard>
      <AppLayout>
        <HomeContent />
      </AppLayout>
    </AuthGuard>
  );
}

function HomeContent() {
  const { user } = useAuth();
  const { habits, loading: habitsLoading } = useHabits(user?.uid);
  const { entries, loading: entriesLoading, saveEntry, getTodayEntry, toggleHabitForToday } =
    useDailyEntries(user?.uid);
  const { profile, loading: profileLoading, updateMission } = useUserProfile(user?.uid);
  const [sheetOpen, setSheetOpen] = useState(false);
  const router = useRouter();

  const loading = habitsLoading || entriesLoading || profileLoading;
  const todayEntry = getTodayEntry();

  // Compute scores
  const todayScore = useMemo(() => todayEntry?.disciplineScore ?? null, [todayEntry]);
  const avgScore = useMemo(() => {
    if (!entries.length) return null;
    const slice = entries.slice(0, 30);
    return Math.round(slice.reduce((s, e) => s + (e.disciplineScore ?? 0), 0) / slice.length);
  }, [entries]);

  const handleSaveEntry = async (
    data: Omit<DailyEntry, 'id' | 'userId' | 'date' | 'createdAt'>,
  ) => {
    await saveEntry(getTodayString(), data);
  };

  const today = new Date();
  const dayName = format(today, 'EEEE');
  const dayNum = format(today, 'd');

  if (loading) return <HomeSkeleton />;

  return (
    <div className="px-4 pt-safe pb-nav animate-fade-in">
      {/* ── Date header ─────────────────────── */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-white font-black text-[32px] tracking-tighter leading-none">
          {dayName}{' '}
          <span className="text-[rgba(255,255,255,0.35)]">{dayNum}</span>
        </h1>
        <button
          onClick={() => router.push('/settings')}
          className="w-9 h-9 rounded-full bg-[rgba(255,255,255,0.07)] flex items-center justify-center tap-scale"
        >
          <User size={16} className="text-[rgba(255,255,255,0.5)]" />
        </button>
      </div>

      {/* ── Mission card ─────────────────────── */}
      <MissionCard
        mission={profile?.mission ?? ''}
        todayScore={todayScore}
        avgScore={avgScore}
        onMissionChange={updateMission}
      />

      {/* ── Habits ──────────────────────────── */}
      <div className="mt-6">
        {habits.length === 0 ? (
          <div className="text-center py-12 space-y-3">
            <p className="text-[rgba(255,255,255,0.3)] text-sm">No habits yet.</p>
            <button
              onClick={() => router.push('/habits')}
              className="text-[#FF6B00] text-sm font-semibold tap-scale"
            >
              Add your first habit →
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[rgba(255,255,255,0.3)] mb-3">
              {(() => {
                const h = today.getHours();
                if (h < 12) return 'Morning';
                if (h < 17) return 'Afternoon';
                return 'Evening';
              })()}
            </p>

            {/* First card — full width */}
            <div className="mb-3">
              <DailyHabitCard
                habit={habits[0]}
                completed={Boolean(todayEntry?.habitResults?.[habits[0].id])}
                streak={getHabitStreak(habits[0].id, entries)}
                onToggle={() => toggleHabitForToday(habits[0].id, habits)}
                featured
              />
            </div>

            {/* Rest — 2 column grid */}
            {habits.length > 1 && (
              <div className="grid grid-cols-2 gap-3">
                {habits.slice(1).map((habit) => (
                  <DailyHabitCard
                    key={habit.id}
                    habit={habit}
                    completed={Boolean(todayEntry?.habitResults?.[habit.id])}
                    streak={getHabitStreak(habit.id, entries)}
                    onToggle={() => toggleHabitForToday(habit.id, habits)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* ── FAB — check-in sheet ─────────────── */}
      <button
        onClick={() => setSheetOpen(true)}
        className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] right-5 w-14 h-14 rounded-2xl card-orange flex items-center justify-center shadow-orange-glow tap-scale z-40"
      >
        <Plus size={24} className="text-black" strokeWidth={2.5} />
      </button>

      {/* ── Check-in sheet ───────────────────── */}
      <CheckInSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        todayEntry={todayEntry}
        onSave={handleSaveEntry}
      />
    </div>
  );
}
