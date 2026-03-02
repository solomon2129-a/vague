'use client';

import Image from 'next/image';
import AuthGuard from '@/components/auth/AuthGuard';
import AppLayout from '@/components/layout/AppLayout';
import { useAuth } from '@/contexts/AuthContext';
import { LogOut, ChevronRight } from 'lucide-react';

export default function SettingsPage() {
  return (
    <AuthGuard>
      <AppLayout>
        <SettingsContent />
      </AppLayout>
    </AuthGuard>
  );
}

function SettingsContent() {
  const { user, signOut } = useAuth();

  return (
    <div className="px-4 pt-safe pb-nav animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-white font-black text-[28px] tracking-tighter">Settings</h1>
        <p className="text-[rgba(255,255,255,0.35)] text-sm mt-0.5">Account & preferences</p>
      </div>

      <div className="space-y-4">
        {/* Profile card */}
        <div className="card-dark rounded-3xl p-5">
          <div className="flex items-center gap-4">
            {user?.photoURL ? (
              <Image
                src={user.photoURL}
                alt="Profile"
                width={52}
                height={52}
                className="rounded-2xl"
                unoptimized
              />
            ) : (
              <div className="w-[52px] h-[52px] rounded-2xl bg-orange-500/20 flex items-center justify-center">
                <span className="text-orange-400 font-bold text-xl">
                  {(user?.displayName || 'U')[0].toUpperCase()}
                </span>
              </div>
            )}
            <div className="min-w-0">
              <p className="text-white font-bold text-base truncate">
                {user?.displayName || 'Anonymous'}
              </p>
              <p className="text-[rgba(255,255,255,0.4)] text-sm truncate">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Score formula */}
        <div className="card-dark rounded-3xl p-5 space-y-3">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[rgba(255,255,255,0.35)] mb-1">
            Score Formula
          </p>
          {[
            { label: 'Early rise (< 7:00 AM)', value: '+10' },
            { label: 'Mood (1–10)', value: '×10%' },
            { label: 'Energy (1–10)', value: '×10%' },
            { label: 'Per habit completed', value: '+10' },
            { label: 'Maximum', value: '100' },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-sm text-[rgba(255,255,255,0.5)]">{label}</span>
              <span className="text-sm font-bold text-orange-400">{value}</span>
            </div>
          ))}
        </div>

        {/* About */}
        <div className="card-dark rounded-3xl p-5">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[rgba(255,255,255,0.35)] mb-2">
            About
          </p>
          <p className="text-sm text-[rgba(255,255,255,0.45)] leading-relaxed">
            Vague is a Stoic-inspired discipline dashboard. Track habits, mood, and energy to build
            an unbreakable practice.
          </p>
          <p className="text-xs text-[rgba(255,255,255,0.2)] mt-3">Version 0.1.0</p>
        </div>

        {/* Sign out */}
        <button
          onClick={signOut}
          className="w-full card-dark rounded-3xl p-5 flex items-center justify-between active:scale-[0.99] transition-transform"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center">
              <LogOut size={16} className="text-red-400" />
            </div>
            <span className="text-red-400 font-semibold text-sm">Sign Out</span>
          </div>
          <ChevronRight size={16} className="text-[rgba(255,255,255,0.2)]" />
        </button>
      </div>
    </div>
  );
}
