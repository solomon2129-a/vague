'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BarChart2, CheckSquare, ListTodo, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/analytics', icon: BarChart2, label: 'Stats' },
  { href: '/habits', icon: CheckSquare, label: 'Habits' },
  { href: '/todo', icon: ListTodo, label: 'Todo' },
  { href: '/settings', icon: Settings, label: 'More' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 flex justify-center"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 8px)' }}
    >
      {/* Pill container — max 430px like app shell */}
      <div className="w-full max-w-[430px] px-4 pb-2">
        <nav className="glass-nav rounded-[2rem] px-2 py-2">
          <div className="flex items-center justify-around">
            {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'flex flex-col items-center justify-center gap-0.5 w-14 h-12 rounded-2xl tap-scale transition-all duration-200',
                    active
                      ? 'bg-[#FF6B00]/15'
                      : 'bg-transparent',
                  )}
                >
                  <Icon
                    size={21}
                    strokeWidth={active ? 2.5 : 1.8}
                    className={cn(
                      'transition-colors duration-200',
                      active ? 'text-[#FF6B00]' : 'text-[rgba(255,255,255,0.35)]',
                    )}
                  />
                  <span
                    className={cn(
                      'text-[9px] font-medium tracking-wide transition-colors duration-200',
                      active ? 'text-[#FF6B00]' : 'text-[rgba(255,255,255,0.25)]',
                    )}
                  >
                    {label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
