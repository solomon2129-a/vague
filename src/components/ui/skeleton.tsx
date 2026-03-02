import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  count?: number;
  height?: string;
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('skeleton', className)} />;
}

export function SkeletonCard({ className }: { className?: string }) {
  return <div className={cn('skeleton h-36 rounded-3xl', className)} />;
}

export function SkeletonText({ className }: { className?: string }) {
  return <div className={cn('skeleton h-4 rounded-xl', className)} />;
}

export function HomeSkeleton() {
  return (
    <div className="px-4 pt-safe pb-nav space-y-4 animate-fade-in">
      {/* Date header */}
      <div className="skeleton h-8 w-40 rounded-xl mb-6" />
      {/* Mission card */}
      <div className="skeleton h-44 rounded-3xl" />
      {/* Section label */}
      <div className="skeleton h-3 w-20 rounded-full mt-6" />
      {/* Habit grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="skeleton col-span-2 h-36 rounded-3xl" />
        <div className="skeleton h-32 rounded-3xl" />
        <div className="skeleton h-32 rounded-3xl" />
        <div className="skeleton h-32 rounded-3xl" />
        <div className="skeleton h-32 rounded-3xl" />
      </div>
    </div>
  );
}
