'use client';

import BottomNav from './BottomNav';

/**
 * AppLayout — mobile-first shell with fixed bottom navigation.
 * Sidebar is gone. All navigation lives in the bottom tab bar.
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell min-h-screen">
      {/* Page content — padded so it clears the bottom nav */}
      <main className="overflow-x-hidden">{children}</main>

      {/* Fixed bottom tab bar */}
      <BottomNav />
    </div>
  );
}
