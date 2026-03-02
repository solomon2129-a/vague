'use client';

import { useState, useRef, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Habit } from '@/types';

interface HabitListProps {
  habits: Habit[];
  onAdd: (name: string, type: Habit['type'], description?: string) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
  showAddSheet: boolean;
  onCloseAddSheet: () => void;
}

export default function HabitList({
  habits,
  onAdd,
  onRemove,
  showAddSheet,
  onCloseAddSheet,
}: HabitListProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [adding, setAdding] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showAddSheet) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [showAddSheet]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setAdding(true);
    try {
      await onAdd(name.trim(), 'boolean', description.trim());
      setName('');
      setDescription('');
      onCloseAddSheet();
      toast.success('Habit added');
    } catch {
      toast.error('Failed to add habit');
    } finally {
      setAdding(false);
    }
  };

  const handleRemove = async (habit: Habit) => {
    try {
      await onRemove(habit.id);
      toast.success('Habit removed');
    } catch {
      toast.error('Failed to remove habit');
    }
  };

  return (
    <>
      {/* Habit list */}
      {habits.length === 0 ? (
        <div className="card-dark rounded-3xl p-12 text-center">
          <p className="text-[rgba(255,255,255,0.2)] text-sm">
            No habits yet. Tap + to add your first.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {habits.map((habit, idx) => (
            <div
              key={habit.id}
              className="card-dark rounded-2xl px-4 py-4 flex items-center justify-between group active:scale-[0.99] transition-transform"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-[11px] font-mono text-[rgba(255,255,255,0.2)] w-5 flex-shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <p className="text-white font-semibold text-sm truncate">{habit.name}</p>
                  {habit.description && (
                    <p className="text-[rgba(255,255,255,0.35)] text-xs mt-0.5 truncate">
                      {habit.description}
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={() => handleRemove(habit)}
                className="ml-3 flex-shrink-0 text-[rgba(255,255,255,0.15)] active:text-red-400 transition-colors p-1"
                aria-label="Remove habit"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}

          <p className="text-[11px] text-[rgba(255,255,255,0.2)] text-center pt-2">
            +10 per completed habit · capped at 100
          </p>
        </div>
      )}

      {/* Add habit bottom sheet */}
      {showAddSheet && (
        <>
          <div
            className="sheet-overlay"
            onClick={onCloseAddSheet}
          />
          <div className="sheet-panel">
            {/* Drag handle */}
            <div className="flex justify-center mb-5">
              <div className="w-10 h-1 rounded-full bg-[rgba(255,255,255,0.15)]" />
            </div>

            <h2 className="text-white font-bold text-lg mb-5">New Habit</h2>

            <form onSubmit={handleAdd} className="space-y-3">
              <div>
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Habit name…"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[rgba(255,255,255,0.06)] rounded-2xl px-4 py-3.5 text-white placeholder-[rgba(255,255,255,0.3)] text-sm outline-none focus:ring-1 focus:ring-orange-500/50"
                  autoComplete="off"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Description (optional)…"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[rgba(255,255,255,0.06)] rounded-2xl px-4 py-3.5 text-white placeholder-[rgba(255,255,255,0.3)] text-sm outline-none focus:ring-1 focus:ring-orange-500/50"
                  autoComplete="off"
                />
              </div>
              <button
                type="submit"
                disabled={adding || !name.trim()}
                className="w-full py-4 rounded-2xl bg-orange-500 text-white font-bold text-sm disabled:opacity-40 active:scale-[0.98] transition-transform mt-2"
              >
                {adding ? 'Adding…' : 'Add Habit'}
              </button>
              <button
                type="button"
                onClick={onCloseAddSheet}
                className="w-full py-3.5 rounded-2xl text-[rgba(255,255,255,0.4)] text-sm"
              >
                Cancel
              </button>
            </form>
          </div>
        </>
      )}
    </>
  );
}
