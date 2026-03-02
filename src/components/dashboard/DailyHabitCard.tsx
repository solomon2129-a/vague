'use client';

import { useState } from 'react';
import { Flame } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Habit } from '@/types';

interface DailyHabitCardProps {
  habit: Habit;
  completed: boolean;
  streak: number;
  onToggle: () => void;
  featured?: boolean; // first card spans full width
}

export default function DailyHabitCard({
  habit,
  completed,
  streak,
  onToggle,
  featured = false,
}: DailyHabitCardProps) {
  const [pressing, setPressing] = useState(false);

  const handleTap = () => {
    // Haptic-like visual feedback
    setPressing(true);
    setTimeout(() => setPressing(false), 150);
    // Vibrate on mobile
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(8);
    }
    onToggle();
  };

  return (
    <button
      onClick={handleTap}
      className={cn(
        'relative w-full text-left rounded-3xl p-5 transition-all duration-200 select-none',
        featured ? 'min-h-[160px]' : 'min-h-[140px]',
        completed ? 'card-orange' : 'card-dark',
        pressing && 'scale-[0.96]',
      )}
      style={{ transform: pressing ? 'scale(0.96)' : 'scale(1)', transition: 'transform 0.12s cubic-bezier(0.34,1.56,0.64,1)' }}
    >
      {/* Habit name */}
      <p
        className={cn(
          'font-bold text-[17px] leading-tight tracking-tight',
          completed ? 'text-black' : 'text-[#FAFAFA]',
        )}
      >
        {habit.name}
      </p>

      {/* Description */}
      {habit.description && (
        <p
          className={cn(
            'text-sm mt-1 leading-snug',
            completed ? 'text-black/60' : 'text-[rgba(255,255,255,0.45)]',
          )}
        >
          {habit.description}
        </p>
      )}

      {/* Bottom row */}
      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
        {/* Streak */}
        {streak > 0 ? (
          <div
            className={cn(
              'flex items-center gap-1 text-sm font-semibold',
              completed ? 'text-black/70' : 'text-[rgba(255,255,255,0.4)]',
            )}
          >
            <Flame size={14} />
            <span>x{streak}</span>
          </div>
        ) : (
          <div />
        )}

        {/* Checkmark */}
        <div
          className={cn(
            'w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all duration-200',
            completed
              ? 'bg-black/30 border-transparent'
              : 'border-[rgba(255,255,255,0.15)] bg-transparent',
          )}
        >
          {completed && (
            <svg
              className="animate-scale-in"
              width="14"
              height="11"
              viewBox="0 0 14 11"
              fill="none"
            >
              <path
                d="M1.5 5.5L5.5 9.5L12.5 1.5"
                stroke="black"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      </div>
    </button>
  );
}
