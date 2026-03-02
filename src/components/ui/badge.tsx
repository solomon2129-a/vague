import * as React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'gold' | 'muted';
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 text-xs font-medium tracking-wide',
        {
          'bg-[#1a1a1a] text-[#9ca3af] border border-[#2a2a2a]': variant === 'default',
          'bg-[#c9a84c]/10 text-[#c9a84c] border border-[#c9a84c]/20': variant === 'gold',
          'bg-transparent text-[#6b7280]': variant === 'muted',
        },
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
