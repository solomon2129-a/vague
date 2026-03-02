import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format, subDays } from 'date-fns';
import type { DailyEntry } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function getTodayString(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

export function getLast30Days(): string[] {
  const days: string[] = [];
  for (let i = 29; i >= 0; i--) {
    days.push(format(subDays(new Date(), i), 'yyyy-MM-dd'));
  }
  return days;
}

export function formatDisplayDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return format(date, 'MMM d');
}

export function wakeTimeToDecimal(wakeTime: string): number {
  if (!wakeTime) return 0;
  const [hours, minutes] = wakeTime.split(':').map(Number);
  return hours + minutes / 60;
}

export function calculateDisciplineScore(
  wakeTime: string,
  mood: number,
  energy: number,
  habitResults: Record<string, boolean | number>,
): number {
  let score = 0;

  // Wake time bonus: +10 if before 7:00 AM
  if (wakeTime) {
    const [hours] = wakeTime.split(':').map(Number);
    if (hours < 7) score += 10;
  }

  // Mood score: up to 10 points
  score += 10 * (mood / 10);

  // Energy score: up to 10 points
  score += 10 * (energy / 10);

  // Habit scores: +10 per completed habit
  const completedCount = Object.values(habitResults).filter(Boolean).length;
  score += 10 * completedCount;

  return Math.min(100, Math.round(score));
}

export function calculateStreak(
  entries: { date: string; disciplineScore: number }[],
): { current: number; longest: number } {
  if (entries.length === 0) return { current: 0, longest: 0 };

  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));
  const today = getTodayString();
  const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');

  // Check if streak is active (entry today or yesterday)
  if (sorted[0].date !== today && sorted[0].date !== yesterday) {
    return { current: 0, longest: calculateLongestStreak(sorted) };
  }

  let current = 0;
  let expectedDate = sorted[0].date === today ? today : yesterday;

  for (const entry of sorted) {
    if (entry.date === expectedDate) {
      current++;
      const [y, m, d] = expectedDate.split('-').map(Number);
      const prev = new Date(y, m - 1, d - 1);
      expectedDate = format(prev, 'yyyy-MM-dd');
    } else {
      break;
    }
  }

  return { current, longest: Math.max(current, calculateLongestStreak(sorted)) };
}

/** Returns consecutive-day streak for a single habit */
export function getHabitStreak(habitId: string, entries: DailyEntry[]): number {
  if (!entries.length) return 0;
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));
  const today = getTodayString();
  const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');

  // Only count if the habit was completed today or yesterday
  const latest = sorted.find((e) => e.habitResults?.[habitId]);
  if (!latest) return 0;
  if (latest.date !== today && latest.date !== yesterday) return 0;

  let streak = 0;
  let expected = latest.date === today ? today : yesterday;

  for (const entry of sorted) {
    if (entry.date === expected && entry.habitResults?.[habitId]) {
      streak++;
      const [y, m, d] = expected.split('-').map(Number);
      expected = format(new Date(y, m - 1, d - 1), 'yyyy-MM-dd');
    } else if (entry.date < expected) {
      break;
    }
  }
  return streak;
}

function calculateLongestStreak(
  sorted: { date: string }[],
): number {
  if (sorted.length === 0) return 0;

  let longest = 1;
  let current = 1;

  for (let i = 1; i < sorted.length; i++) {
    const [y1, m1, d1] = sorted[i - 1].date.split('-').map(Number);
    const [y2, m2, d2] = sorted[i].date.split('-').map(Number);
    const prev = new Date(y1, m1 - 1, d1 - 1);
    const prevStr = format(prev, 'yyyy-MM-dd');

    if (prevStr === sorted[i].date) {
      current++;
      longest = Math.max(longest, current);
    } else {
      current = 1;
    }
  }

  return longest;
}
