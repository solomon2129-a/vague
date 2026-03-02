'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function LandingPage() {
  const { user, loading, signInWithGoogle } = useAuth();
  const router = useRouter();
  const [signing, setSigning] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!loading && user) {
      router.replace('/dashboard');
    }
  }, [user, loading, router]);

  const handleSignIn = async () => {
    if (signing) return;
    setSigning(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error(err);
    } finally {
      setSigning(false);
    }
  };

  if (!mounted || loading) {
    return (
      <div className="app-shell min-h-screen flex items-center justify-center">
        <div className="w-14 h-14 rounded-2xl card-orange flex items-center justify-center">
          <span className="text-black font-bold text-2xl">V</span>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell min-h-screen flex flex-col items-center justify-between px-6 pt-20 pb-16 animate-fade-in">
      {/* Top section */}
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8">
        {/* Logo mark */}
        <div className="relative">
          <div className="w-20 h-20 rounded-[28px] card-orange flex items-center justify-center shadow-orange-glow">
            <span className="text-black font-black text-4xl tracking-tighter">V</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#FF6B00] border-2 border-[#0b0b0f] animate-pulse" />
        </div>

        {/* Brand */}
        <div>
          <h1 className="text-[42px] font-black tracking-tighter text-white leading-none">
            Vague
          </h1>
          <p className="text-[rgba(255,255,255,0.4)] text-sm mt-2 tracking-wide">
            discipline · clarity · intention
          </p>
        </div>

        {/* Value prop */}
        <div className="space-y-3 max-w-[280px]">
          {['Track habits daily', 'Measure your discipline', 'Build unstoppable streaks'].map(
            (text, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#FF6B00]/15 flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-[#FF6B00]" />
                </div>
                <span className="text-[rgba(255,255,255,0.6)] text-sm">{text}</span>
              </div>
            ),
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="w-full space-y-4">
        <button
          onClick={handleSignIn}
          disabled={signing}
          className="w-full h-14 rounded-2xl card-orange tap-scale flex items-center justify-center gap-3 disabled:opacity-60"
        >
          {signing ? (
            <div className="w-5 h-5 border-2 border-black/40 border-t-black rounded-full animate-spin" />
          ) : (
            <svg width="20" height="20" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.2c0-.638-.057-1.252-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908C16.658 14.3 17.64 11.944 17.64 9.2z" fill="#4285F4" />
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853" />
              <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05" />
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
            </svg>
          )}
          <span className="text-black font-bold text-[16px] tracking-wide">
            {signing ? 'Signing in…' : 'Continue with Google'}
          </span>
        </button>

        <p className="text-center text-[rgba(255,255,255,0.2)] text-xs tracking-wide">
          Your data syncs across all devices
        </p>
      </div>
    </div>
  );
}
