'use client';

import { useState, useEffect } from 'react';
import * as Slider from '@radix-ui/react-slider';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Habit, DailyEntry } from '@/types';
import { calculateDisciplineScore, getTodayString } from '@/lib/utils';
import { format } from 'date-fns';

interface CheckInFormProps {
  habits: Habit[];
  todayEntry?: DailyEntry;
  onSave: (data: Omit<DailyEntry, 'id' | 'userId' | 'date' | 'createdAt'>) => Promise<void>;
}

export default function CheckInForm({ habits, todayEntry, onSave }: CheckInFormProps) {
  const [wakeTime, setWakeTime] = useState('06:00');
  const [mood, setMood] = useState(7);
  const [energy, setEnergy] = useState(7);
  const [notes, setNotes] = useState('');
  const [habitResults, setHabitResults] = useState<Record<string, boolean>>({});
  const [saving, setSaving] = useState(false);

  // Prefill with today's existing entry
  useEffect(() => {
    if (todayEntry) {
      setWakeTime(todayEntry.wakeTime || '06:00');
      setMood(todayEntry.mood);
      setEnergy(todayEntry.energy);
      setNotes(todayEntry.notes || '');
      const results: Record<string, boolean> = {};
      for (const [key, val] of Object.entries(todayEntry.habitResults)) {
        results[key] = Boolean(val);
      }
      setHabitResults(results);
    }
  }, [todayEntry]);

  const toggleHabit = (habitId: string) => {
    setHabitResults((prev) => ({ ...prev, [habitId]: !prev[habitId] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const score = calculateDisciplineScore(wakeTime, mood, energy, habitResults);
      await onSave({ wakeTime, mood, energy, notes, habitResults, disciplineScore: score });
      toast.success(`Entry saved — Discipline score: ${score}`);
    } catch {
      toast.error('Failed to save entry.');
    } finally {
      setSaving(false);
    }
  };

  const previewScore = calculateDisciplineScore(wakeTime, mood, energy, habitResults);
  const today = getTodayString();
  const displayDate = format(new Date(), 'MMMM d, yyyy');

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xs tracking-widest uppercase text-[#9ca3af]">Daily Check-in</h2>
        <span className="text-xs text-[#4a4a4a]">{displayDate}</span>
      </div>

      {/* Wake time */}
      <div className="space-y-2">
        <Label htmlFor="wake-time">Wake Time</Label>
        <Input
          id="wake-time"
          type="time"
          value={wakeTime}
          onChange={(e) => setWakeTime(e.target.value)}
          className="w-36"
        />
        {wakeTime && parseInt(wakeTime.split(':')[0]) < 7 && (
          <p className="text-[10px] tracking-wider text-[#c9a84c]">+10 early rise bonus</p>
        )}
      </div>

      {/* Mood */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Mood</Label>
          <span className="text-sm text-[#c9a84c] font-mono">{mood}/10</span>
        </div>
        <Slider.Root
          className="relative flex items-center select-none touch-none w-full h-5"
          value={[mood]}
          min={1}
          max={10}
          step={1}
          onValueChange={([v]) => setMood(v)}
        >
          <Slider.Track className="bg-[#2a2a2a] relative grow h-0.5">
            <Slider.Range className="absolute bg-[#c9a84c] h-full" />
          </Slider.Track>
          <Slider.Thumb className="block w-3 h-3 bg-[#c9a84c] focus:outline-none cursor-pointer" />
        </Slider.Root>
      </div>

      {/* Energy */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Energy</Label>
          <span className="text-sm text-[#c9a84c] font-mono">{energy}/10</span>
        </div>
        <Slider.Root
          className="relative flex items-center select-none touch-none w-full h-5"
          value={[energy]}
          min={1}
          max={10}
          step={1}
          onValueChange={([v]) => setEnergy(v)}
        >
          <Slider.Track className="bg-[#2a2a2a] relative grow h-0.5">
            <Slider.Range className="absolute bg-[#c9a84c] h-full" />
          </Slider.Track>
          <Slider.Thumb className="block w-3 h-3 bg-[#c9a84c] focus:outline-none cursor-pointer" />
        </Slider.Root>
      </div>

      {/* Habits */}
      {habits.length > 0 && (
        <div className="space-y-2">
          <Label>Habits</Label>
          <div className="space-y-2 mt-2">
            {habits.map((habit) => (
              <button
                key={habit.id}
                type="button"
                onClick={() => toggleHabit(habit.id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 border border-[#2a2a2a] hover:border-[#3a3a3a] transition-colors text-left"
              >
                <div
                  className={`w-4 h-4 border flex items-center justify-center flex-shrink-0 transition-colors ${
                    habitResults[habit.id]
                      ? 'border-[#c9a84c] bg-[#c9a84c]/10'
                      : 'border-[#2a2a2a]'
                  }`}
                >
                  {habitResults[habit.id] && (
                    <svg
                      width="9"
                      height="7"
                      viewBox="0 0 9 7"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 3L3.5 5.5L8 1"
                        stroke="#c9a84c"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
                <span
                  className={`text-sm ${habitResults[habit.id] ? 'text-[#f5f5f0]' : 'text-[#6b7280]'}`}
                >
                  {habit.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Notes */}
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          placeholder="Reflections, intentions, observations..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="min-h-[80px]"
        />
      </div>

      {/* Submit */}
      <div className="flex items-center justify-between pt-2">
        <div className="text-xs text-[#4a4a4a]">
          Preview score:{' '}
          <span className="text-[#c9a84c] font-mono">{previewScore}</span>
        </div>
        <Button type="submit" disabled={saving} className="text-xs tracking-widest">
          {saving ? 'SAVING...' : todayEntry ? 'UPDATE ENTRY' : 'SAVE ENTRY'}
        </Button>
      </div>
    </form>
  );
}
