'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  CheckSquare,
  BarChart2,
  ListTodo,
  FileText,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/habits', label: 'Habits', icon: CheckSquare },
  { href: '/analytics', label: 'Analytics', icon: BarChart2 },
  { href: '/todo', label: 'Todo', icon: ListTodo },
  { href: '/pages', label: 'Pages', icon: FileText },
  { href: '/settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
  onClose?: () => void;
}

export default function Sidebar({ onClose }: SidebarProps) {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  return (
    <aside className="flex flex-col h-full bg-[#0f0f0f] border-r border-[#1a1a1a] w-56">
      {/* Logo */}
      <div className="flex items-center justify-between h-14 px-6 border-b border-[#1a1a1a]">
        <span className="font-serif text-[#c9a84c] tracking-[0.3em] text-sm">VAGUE</span>
        {onClose && (
          <button
            onClick={onClose}
            className="text-[#4a4a4a] hover:text-[#f5f5f0] transition-colors md:hidden"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-0.5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 text-sm transition-all duration-150',
                active
                  ? 'text-[#c9a84c] bg-[#c9a84c]/5 border-l border-[#c9a84c]'
                  : 'text-[#6b7280] hover:text-[#f5f5f0] hover:bg-[#1a1a1a] border-l border-transparent',
              )}
            >
              <Icon size={15} strokeWidth={active ? 2 : 1.5} />
              <span className={cn('tracking-wide', active && 'text-[#c9a84c]')}>{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User section */}
      <div className="border-t border-[#1a1a1a] p-4 space-y-3">
        {user && (
          <div className="px-1">
            <p className="text-[10px] tracking-widest uppercase text-[#4a4a4a] mb-0.5">signed in as</p>
            <p className="text-xs text-[#6b7280] truncate">{user.displayName || user.email}</p>
          </div>
        )}
        <button
          onClick={signOut}
          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-[#4a4a4a] hover:text-[#ef4444] hover:bg-[#1a1a1a] transition-all duration-150"
        >
          <LogOut size={14} />
          <span className="tracking-wide">Sign out</span>
        </button>
      </div>
    </aside>
  );
}
