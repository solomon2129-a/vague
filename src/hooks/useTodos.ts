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
import { Todo } from '@/types';

export function useTodos(userId: string | undefined) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setTodos([]);
      setLoading(false);
      return;
    }

    const q = query(collection(db, 'todos'), where('userId', '==', userId));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          createdAt: d.data().createdAt?.toDate() ?? new Date(),
        })) as Todo[];
        data.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        setTodos(data);
        setLoading(false);
      },
      (err) => {
        console.warn('[useTodos] Firestore error:', err);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [userId]);

  const addTodo = async (text: string) => {
    if (!userId) return;
    await addDoc(collection(db, 'todos'), {
      userId,
      text,
      completed: false,
      createdAt: serverTimestamp(),
    });
  };

  const toggleTodo = async (todoId: string, completed: boolean) => {
    await updateDoc(doc(db, 'todos', todoId), { completed });
  };

  const removeTodo = async (todoId: string) => {
    await deleteDoc(doc(db, 'todos', todoId));
  };

  return { todos, loading, addTodo, toggleTodo, removeTodo };
}
