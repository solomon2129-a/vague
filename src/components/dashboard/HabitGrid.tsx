'use client';

import { Habit, DailyEntry } from '@/types';
import { getLast30Days, formatDisplayDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface HabitGridProps {
  habits: Habit[];
  entries: DailyEntry[];
}

export default function HabitGrid({ habits, entries }: HabitGridProps) {
  const days = getLast30Days();

  if (habits.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-[#4a4a4a] text-xs tracking-widest">
          No habits yet. Add habits to see your grid.
        </p>
      </div>
    );
  }

  const entryMap = new Map<string, DailyEntry>();
  for (const entry of entries) {
    entryMap.set(entry.date, entry);
  }

  // Show every 5th day label to avoid crowding
  const getLabelForDay = (day: string, idx: number) => {
    if (idx === 0 || idx === days.length - 1 || idx % 5 === 0) {
      return formatDisplayDate(day);
    }
    return '';
  };

  return (
    <div className="space-y-2">
      <h2 className="text-xs tracking-widest uppercase text-[#9ca3af]">30-Day Habit Grid</h2>

      <div className="overflow-x-auto pb-2">
        <div className="min-w-max">
          {/* Day headers */}
          <div className="flex mb-2 pl-32">
            {days.map((day, idx) => (
              <div key={day} className="w-5 flex-shrink-0 flex items-end justify-center">
                <span className="text-[8px] text-[#2a2a2a] rotate-0">
                  {getLabelForDay(day, idx) ? formatDisplayDate(day).split(' ')[1] : ''}
                </span>
              </div>
            ))}
          </div>

          {/* Habit rows */}
          {habits.map((habit) => (
            <div key={habit.id} className="flex items-center mb-1.5">
              {/* Habit name */}
              <div className="w-32 flex-shrink-0 pr-3">
                <span className="text-[11px] text-[#6b7280] truncate block text-right">
                  {habit.name}
                </span>
              </div>

              {/* Day cells */}
              {days.map((day) => {
                const entry = entryMap.get(day);
                const completed = entry
                  ? Boolean(entry.habitResults?.[habit.id])
                  : false;
                const hasEntry = Boolean(entry);

                return (
                  <div
                    key={day}
                    className="w-5 h-5 flex-shrink-0 flex items-center justify-center"
                    title={`${habit.name} — ${day}`}
                  >
                    <div
                      className={cn('w-3.5 h-3.5', {
                        'bg-[#c9a84c]': completed,
                        'bg-[#1a1a1a] border border-[#2a2a2a]': hasEntry && !completed,
                        'bg-transparent': !hasEntry,
                      })}
                    />
                  </div>
                );
              })}
            </div>
          ))}

          {/* Legend */}
          <div className="flex items-center gap-4 mt-4 pl-32">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-[#c9a84c]" />
              <span className="text-[10px] text-[#4a4a4a]">Done</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-[#1a1a1a] border border-[#2a2a2a]" />
              <span className="text-[10px] text-[#4a4a4a]">Skipped</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-transparent" />
              <span className="text-[10px] text-[#4a4a4a]">No entry</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
