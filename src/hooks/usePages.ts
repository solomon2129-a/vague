'use client';

import { useState, useEffect } from 'react';
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Page } from '@/types';

export function usePages(userId: string | undefined) {
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setPages([]);
      setLoading(false);
      return;
    }

    const q = query(collection(db, 'pages'), where('userId', '==', userId));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          createdAt: d.data().createdAt?.toDate() ?? new Date(),
        })) as Page[];
        data.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        setPages(data);
        setLoading(false);
      },
      (err) => {
        console.warn('[usePages] Firestore error:', err);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [userId]);

  const createPage = async (title: string, content: string = '') => {
    if (!userId) return undefined;
    const docRef = await addDoc(collection(db, 'pages'), {
      userId,
      title,
      content,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  };

  const updatePage = async (pageId: string, title: string, content: string) => {
    await updateDoc(doc(db, 'pages', pageId), { title, content });
  };

  const removePage = async (pageId: string) => {
    await deleteDoc(doc(db, 'pages', pageId));
  };

  return { pages, loading, createPage, updatePage, removePage };
}
