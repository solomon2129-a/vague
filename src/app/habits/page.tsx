'use client';

import { useState } from 'react';
import AuthGuard from '@/components/auth/AuthGuard';
import AppLayout from '@/components/layout/AppLayout';
import HabitList from '@/components/habits/HabitList';
import { useAuth } from '@/contexts/AuthContext';
import { useHabits } from '@/hooks/useHabits';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus } from 'lucide-react';

export default function HabitsPage() {
  return (
    <AuthGuard>
      <AppLayout>
        <HabitsContent />
      </AppLayout>
    </AuthGuard>
  );
}

function HabitsContent() {
  const { user } = useAuth();
  const { habits, loading, addHabit, removeHabit } = useHabits(user?.uid);
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="px-4 pt-safe pb-nav animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-white font-black text-[28px] tracking-tighter">Habits</h1>
          <p className="text-[rgba(255,255,255,0.35)] text-sm mt-0.5">Shape your practice</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="w-10 h-10 rounded-2xl bg-orange-500 flex items-center justify-center active:scale-90 transition-transform"
          aria-label="Add habit"
        >
          <Plus size={20} className="text-white" />
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-16 rounded-2xl" />
          ))}
        </div>
      ) : (
        <HabitList
          habits={habits}
          onAdd={addHabit}
          onRemove={removeHabit}
          showAddSheet={showAdd}
          onCloseAddSheet={() => setShowAdd(false)}
        />
      )}
    </div>
  );
}
