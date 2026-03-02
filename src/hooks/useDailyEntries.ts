'use client';

import { useState, useEffect } from 'react';
import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { DailyEntry, Habit } from '@/types';
import { getTodayString, calculateDisciplineScore } from '@/lib/utils';

export function useDailyEntries(userId: string | undefined) {
  const [entries, setEntries] = useState<DailyEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setEntries([]);
      setLoading(false);
      return;
    }

    // No orderBy — avoids composite index requirement. Sort client-side.
    const q = query(collection(db, 'dailyEntries'), where('userId', '==', userId));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          createdAt: d.data().createdAt?.toDate() ?? new Date(),
        })) as DailyEntry[];
        // Sort descending by date string (YYYY-MM-DD sorts lexicographically)
        data.sort((a, b) => b.date.localeCompare(a.date));
        setEntries(data);
        setLoading(false);
      },
      (err) => {
        console.warn('[useDailyEntries] Firestore error:', err);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [userId]);

  const saveEntry = async (
    date: string,
    data: Omit<DailyEntry, 'id' | 'userId' | 'date' | 'createdAt'>,
  ) => {
    if (!userId) return;
    const entryId = `${userId}_${date}`;
    await setDoc(
      doc(db, 'dailyEntries', entryId),
      {
        userId,
        date,
        ...data,
        createdAt: serverTimestamp(),
      },
      { merge: true },
    );
  };

  const getTodayEntry = (): DailyEntry | undefined => {
    const today = getTodayString();
    return entries.find((e) => e.date === today);
  };

  const getEntryByDate = (date: string): DailyEntry | undefined => {
    return entries.find((e) => e.date === date);
  };

  /** Toggle a single habit for today — auto-creates the entry if needed */
  const toggleHabitForToday = async (habitId: string, habits: Habit[]) => {
    if (!userId) return;
    const today = getTodayString();
    const existing = entries.find((e) => e.date === today);
    const currentResults: Record<string, boolean | number> = existing?.habitResults ?? {};
    const newResults = { ...currentResults, [habitId]: !currentResults[habitId] };
    const score = calculateDisciplineScore(
      existing?.wakeTime ?? '07:00',
      existing?.mood ?? 5,
      existing?.energy ?? 5,
      newResults,
    );
    await saveEntry(today, {
      wakeTime: existing?.wakeTime ?? '07:00',
      mood: existing?.mood ?? 5,
      energy: existing?.energy ?? 5,
      notes: existing?.notes ?? '',
      habitResults: newResults,
      disciplineScore: score,
    });
  };

  return { entries, loading, saveEntry, getTodayEntry, getEntryByDate, toggleHabitForToday };
}
