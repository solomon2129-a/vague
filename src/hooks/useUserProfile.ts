'use client';

import { useState, useEffect } from 'react';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { UserProfile } from '@/types';

export function useUserProfile(userId: string | undefined) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setProfile(null);
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(
      doc(db, 'users', userId),
      (snap) => {
        if (snap.exists()) {
          setProfile({
            uid: snap.id,
            ...snap.data(),
            createdAt: snap.data().createdAt?.toDate() ?? new Date(),
          } as UserProfile);
        }
        setLoading(false);
      },
      (err) => {
        console.warn('[useUserProfile] Firestore error:', err);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [userId]);

  const updateMission = async (mission: string) => {
    if (!userId) return;
    await updateDoc(doc(db, 'users', userId), { mission });
  };

  return { profile, loading, updateMission };
}
