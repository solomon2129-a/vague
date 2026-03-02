'use client';

import { useState, useRef, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Todo } from '@/types';
import { cn } from '@/lib/utils';

interface TodoListProps {
  todos: Todo[];
  onAdd: (text: string) => Promise<void>;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

export default function TodoList({ todos, onAdd, onToggle, onRemove }: TodoListProps) {
  const [text, setText] = useState('');
  const [adding, setAdding] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setAdding(true);
    try {
      await onAdd(text.trim());
      setText('');
    } catch {
      toast.error('Failed to add task');
    } finally {
      setAdding(false);
    }
  };

  const incomplete = todos.filter((t) => !t.completed);
  const complete = todos.filter((t) => t.completed);

  return (
    <div className="space-y-5">
      {/* Quick-add input */}
      <form onSubmit={handleAdd} className="flex gap-2.5">
        <input
          ref={inputRef}
          type="text"
          placeholder="Add a task…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 bg-[rgba(255,255,255,0.06)] rounded-2xl px-4 py-3.5 text-white placeholder-[rgba(255,255,255,0.3)] text-sm outline-none focus:ring-1 focus:ring-orange-500/50"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={adding || !text.trim()}
          className="w-12 h-12 rounded-2xl bg-orange-500 flex items-center justify-center disabled:opacity-40 active:scale-90 transition-transform flex-shrink-0"
          aria-label="Add task"
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 18 18">
            <path d="M9 3v12M3 9h12" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </form>

      {/* Empty state */}
      {todos.length === 0 && (
        <div className="card-dark rounded-3xl p-12 text-center">
          <p className="text-[rgba(255,255,255,0.2)] text-sm">No tasks. Add one above.</p>
        </div>
      )}

      {/* Incomplete todos */}
      {incomplete.length > 0 && (
        <div className="space-y-2.5">
          {incomplete.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onRemove={onRemove} />
          ))}
        </div>
      )}

      {/* Completed section */}
      {complete.length > 0 && (
        <div className="space-y-2">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[rgba(255,255,255,0.25)] px-1">
            Done · {complete.length}
          </p>
          <div className="space-y-2.5">
            {complete.map((todo) => (
              <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onRemove={onRemove} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function TodoItem({
  todo,
  onToggle,
  onRemove,
}: {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}) {
  return (
    <div
      className={cn(
        'card-dark rounded-2xl px-4 py-3.5 flex items-center gap-3 active:scale-[0.99] transition-transform',
        todo.completed && 'opacity-50',
      )}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id, !todo.completed)}
        className="flex-shrink-0 active:scale-90 transition-transform"
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        <div
          className={cn(
            'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all',
            todo.completed
              ? 'border-orange-500 bg-orange-500'
              : 'border-[rgba(255,255,255,0.2)]',
          )}
        >
          {todo.completed && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path
                d="M1.5 4L3.8 6.5L8.5 1.5"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      </button>

      {/* Text */}
      <span
        className={cn(
          'flex-1 text-sm',
          todo.completed
            ? 'text-[rgba(255,255,255,0.3)] line-through'
            : 'text-white',
        )}
      >
        {todo.text}
      </span>

      {/* Delete */}
      <button
        onClick={() => onRemove(todo.id)}
        className="flex-shrink-0 text-[rgba(255,255,255,0.15)] active:text-red-400 transition-colors p-1"
        aria-label="Remove task"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
