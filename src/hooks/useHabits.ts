'use client';

import { useState, useEffect } from 'react';
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Habit } from '@/types';

export function useHabits(userId: string | undefined) {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setHabits([]);
      setLoading(false);
      return;
    }

    // No orderBy — avoids requiring a composite Firestore index.
    // Sort client-side instead.
    const q = query(collection(db, 'habits'), where('userId', '==', userId));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          createdAt: d.data().createdAt?.toDate() ?? new Date(),
        })) as Habit[];
        // Sort ascending by creation time client-side
        data.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
        setHabits(data);
        setLoading(false);
      },
      (err) => {
        // CRITICAL: error handler ensures loading resolves even on Firestore errors
        console.warn('[useHabits] Firestore error:', err);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [userId]);

  const addHabit = async (name: string, type: Habit['type'] = 'boolean', description = '') => {
    if (!userId) return;
    await addDoc(collection(db, 'habits'), {
      userId,
      name,
      description,
      type,
      createdAt: serverTimestamp(),
    });
  };

  const removeHabit = async (habitId: string) => {
    await deleteDoc(doc(db, 'habits', habitId));
  };

  return { habits, loading, addHabit, removeHabit };
}
