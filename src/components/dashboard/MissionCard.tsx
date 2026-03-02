'use client';

import { useState, useRef, useEffect } from 'react';
import { Pencil } from 'lucide-react';

interface MissionCardProps {
  mission: string;
  todayScore: number | null;
  avgScore: number | null;
  onMissionChange: (val: string) => void;
}

/** Animated number count-up */
function AnimatedNumber({
  value,
  suffix = '',
  decimals = 1,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
}) {
  const [displayed, setDisplayed] = useState(0);
  const prevRef = useRef(0);

  useEffect(() => {
    const from = prevRef.current;
    const to = value;
    prevRef.current = to;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayed(from + (to - from) * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value]);

  return (
    <span>
      {displayed.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function MissionCard({
  mission,
  todayScore,
  avgScore,
  onMissionChange,
}: MissionCardProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(mission);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setDraft(mission), [mission]);

  const startEdit = () => {
    setEditing(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const commitEdit = () => {
    setEditing(false);
    if (draft.trim() && draft !== mission) onMissionChange(draft.trim());
  };

  const today = todayScore ?? 0;
  const avg = avgScore ?? 0;

  return (
    <div className="card-orange rounded-3xl p-5 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1 mr-3">
          <p className="text-black/50 text-[10px] font-semibold tracking-[0.15em] uppercase mb-1 flex items-center gap-1.5">
            <Pencil size={9} />
            My Mission
          </p>

          {editing ? (
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={commitEdit}
              onKeyDown={(e) => e.key === 'Enter' && commitEdit()}
              className="w-full bg-black/20 rounded-xl px-3 py-1.5 text-black placeholder-black/40 text-lg font-bold outline-none border border-black/20"
              maxLength={80}
            />
          ) : (
            <button
              onClick={startEdit}
              className="text-left w-full text-black font-bold text-[20px] leading-tight tracking-tight"
            >
              {mission || (
                <span className="opacity-40 text-[17px] font-medium">
                  tap to set your mission…
                </span>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="space-y-1">
        <div className="h-1 bg-black/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-black/40 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${today}%` }}
          />
        </div>
      </div>

      {/* Scores row */}
      <div className="flex items-end gap-6">
        <div>
          <p className="text-black/50 text-[10px] font-semibold tracking-[0.12em] uppercase mb-0">
            Today Score
          </p>
          <p className="text-black font-black text-[52px] leading-none tracking-tighter">
            <AnimatedNumber value={today} suffix="%" decimals={0} />
          </p>
        </div>
        <div className="pb-2">
          <p className="text-black/50 text-[10px] font-semibold tracking-[0.12em] uppercase mb-0">
            Last 30 Days
          </p>
          <p className="text-black/70 font-bold text-[32px] leading-none tracking-tight">
            <AnimatedNumber value={avg} suffix="%" decimals={0} />
          </p>
        </div>
      </div>
    </div>
  );
}
