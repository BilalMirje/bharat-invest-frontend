import type { LucideIcon } from 'lucide-react';
import { clsx } from '@/lib/clsx';

interface KpiCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  delta?: string;
  deltaPositive?: boolean;
  iconBg?: string;
}

export function KpiCard({ label, value, icon: Icon, delta, deltaPositive = true, iconBg = 'bg-primary-50 text-primary-600' }: KpiCardProps) {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-navy-400">{label}</p>
        <div className={clsx('flex h-9 w-9 items-center justify-center rounded-xl', iconBg)}>
          <Icon className="h-4.5 w-4.5" strokeWidth={2} />
        </div>
      </div>
      <p className="mt-2 text-2xl font-bold tracking-tight text-navy-900 tabular-nums">{value}</p>
      {delta && (
        <p className={clsx('mt-1.5 text-xs font-medium', deltaPositive ? 'text-emerald-600' : 'text-red-600')}>
          {delta}
        </p>
      )}
    </div>
  );
}
