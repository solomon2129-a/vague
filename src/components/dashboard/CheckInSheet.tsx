'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import * as Slider from '@radix-ui/react-slider';
import { toast } from 'sonner';
import { DailyEntry } from '@/types';
import { calculateDisciplineScore, getTodayString } from '@/lib/utils';

interface CheckInSheetProps {
  open: boolean;
  onClose: () => void;
  todayEntry?: DailyEntry;
  onSave: (data: Omit<DailyEntry, 'id' | 'userId' | 'date' | 'createdAt'>) => Promise<void>;
}

export default function CheckInSheet({ open, onClose, todayEntry, onSave }: CheckInSheetProps) {
  const [wakeTime, setWakeTime] = useState('06:30');
  const [mood, setMood] = useState(7);
  const [energy, setEnergy] = useState(7);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (todayEntry) {
      setWakeTime(todayEntry.wakeTime || '06:30');
      setMood(todayEntry.mood ?? 7);
      setEnergy(todayEntry.energy ?? 7);
      setNotes(todayEntry.notes ?? '');
    }
  }, [todayEntry, open]);

  if (!open) return null;

  const handleSave = async () => {
    setSaving(true);
    try {
      const score = calculateDisciplineScore(
        wakeTime,
        mood,
        energy,
        todayEntry?.habitResults ?? {},
      );
      await onSave({
        wakeTime,
        mood,
        energy,
        notes,
        habitResults: todayEntry?.habitResults ?? {},
        disciplineScore: score,
      });
      toast.success('Check-in saved');
      onClose();
    } catch {
      toast.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end" style={{ maxWidth: 430, margin: '0 auto' }}>
      {/* Overlay */}
      <div className="absolute inset-0 sheet-overlay" onClick={onClose} />

      {/* Sheet */}
      <div className="relative sheet-panel px-5 pt-3 pb-8 space-y-6 animate-slide-up"
           style={{ paddingBottom: 'calc(2rem + env(safe-area-inset-bottom, 0px))' }}>
        {/* Handle */}
        <div className="flex justify-center pt-1">
          <div className="w-10 h-1 rounded-full bg-[rgba(255,255,255,0.15)]" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-white font-bold text-xl">Check-in</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[rgba(255,255,255,0.08)] flex items-center justify-center"
          >
            <X size={15} className="text-[rgba(255,255,255,0.6)]" />
          </button>
        </div>

        {/* Wake time */}
        <div className="space-y-2">
          <label className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[rgba(255,255,255,0.4)]">
            Wake Time
            {wakeTime && parseInt(wakeTime) < 7 && (
              <span className="ml-2 text-[#FF6B00]">+10 pts</span>
            )}
          </label>
          <input
            type="time"
            value={wakeTime}
            onChange={(e) => setWakeTime(e.target.value)}
            className="h-12 px-4 bg-[rgba(255,255,255,0.07)] rounded-2xl text-white text-sm w-full outline-none border border-[rgba(255,255,255,0.08)] focus:border-[#FF6B00] transition-colors"
          />
        </div>

        {/* Mood */}
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <label className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[rgba(255,255,255,0.4)]">
              Mood
            </label>
            <span className="text-[#FF6B00] font-bold text-lg">{mood}</span>
          </div>
          <Slider.Root
            className="relative flex items-center select-none w-full h-6 touch-none"
            value={[mood]}
            min={1}
            max={10}
            step={1}
            onValueChange={([v]) => setMood(v)}
          >
            <Slider.Track className="relative grow h-1 rounded-full">
              <Slider.Range />
            </Slider.Track>
            <Slider.Thumb />
          </Slider.Root>
        </div>

        {/* Energy */}
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <label className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[rgba(255,255,255,0.4)]">
              Energy
            </label>
            <span className="text-[#FF6B00] font-bold text-lg">{energy}</span>
          </div>
          <Slider.Root
            className="relative flex items-center select-none w-full h-6 touch-none"
            value={[energy]}
            min={1}
            max={10}
            step={1}
            onValueChange={([v]) => setEnergy(v)}
          >
            <Slider.Track className="relative grow h-1 rounded-full">
              <Slider.Range />
            </Slider.Track>
            <Slider.Thumb />
          </Slider.Root>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[rgba(255,255,255,0.4)]">
            Notes
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Reflections, intentions…"
            rows={3}
            className="w-full bg-[rgba(255,255,255,0.07)] rounded-2xl px-4 py-3 text-white text-sm placeholder-[rgba(255,255,255,0.2)] outline-none border border-[rgba(255,255,255,0.08)] focus:border-[#FF6B00] transition-colors resize-none"
          />
        </div>

        {/* Save */}
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full h-14 rounded-2xl card-orange tap-scale flex items-center justify-center disabled:opacity-60"
        >
          {saving ? (
            <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
          ) : (
            <span className="text-black font-bold text-[16px]">Save Check-in</span>
          )}
        </button>
      </div>
    </div>
  );
}
