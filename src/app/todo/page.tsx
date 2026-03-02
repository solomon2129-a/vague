'use client';

import AuthGuard from '@/components/auth/AuthGuard';
import AppLayout from '@/components/layout/AppLayout';
import TodoList from '@/components/todo/TodoList';
import { useAuth } from '@/contexts/AuthContext';
import { useTodos } from '@/hooks/useTodos';
import { Skeleton } from '@/components/ui/skeleton';

export default function TodoPage() {
  return (
    <AuthGuard>
      <AppLayout>
        <TodoContent />
      </AppLayout>
    </AuthGuard>
  );
}

function TodoContent() {
  const { user } = useAuth();
  const { todos, loading, addTodo, toggleTodo, removeTodo } = useTodos(user?.uid);

  const completed = todos.filter((t) => t.completed).length;

  return (
    <div className="px-4 pt-safe pb-nav animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h1 className="text-white font-black text-[28px] tracking-tighter">Tasks</h1>
          <p className="text-[rgba(255,255,255,0.35)] text-sm mt-0.5">Execute without hesitation</p>
        </div>
        {todos.length > 0 && (
          <div className="card-dark rounded-xl px-3 py-1.5">
            <span className="text-xs font-bold text-orange-400">
              {completed}/{todos.length}
            </span>
          </div>
        )}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-14 rounded-2xl" />
          ))}
        </div>
      ) : (
        <TodoList todos={todos} onAdd={addTodo} onToggle={toggleTodo} onRemove={removeTodo} />
      )}
    </div>
  );
}
