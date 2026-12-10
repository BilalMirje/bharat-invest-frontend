import { Building2, TrendingUp, Zap } from 'lucide-react';
import type { Business } from '@/types';
import { formatCurrency, formatCompact } from '@/lib/format';
import { StatusBadge, ScoreBadge } from '@/components/ui/Badge';
import { CardSkeleton } from '@/components/ui/Feedback';
import { clsx } from '@/lib/clsx';

const categoryIcons: Record<string, typeof Building2> = {
  Tech: Zap,
  Food: Building2,
  Health: TrendingUp,
  Fintech: TrendingUp,
};

const categoryStyles: Record<string, string> = {
  Tech: 'bg-primary-50 text-primary-600',
  Food: 'bg-amber-50 text-amber-600',
  Health: 'bg-teal-50 text-teal-600',
  Fintech: 'bg-emerald-50 text-emerald-600',
};

export function BusinessCard({ business, onClick, locked = false }: { business: Business; onClick?: () => void; locked?: boolean }) {
  const Icon = categoryIcons[business.category] ?? Building2;
  return (
    <div
      onClick={locked ? undefined : onClick}
      className={clsx(
        'group rounded-2xl border border-navy-100 bg-white p-5 shadow-card transition-all duration-200',
        !locked && 'cursor-pointer hover:shadow-card-hover hover:-translate-y-0.5 hover:border-primary-200',
        locked && 'opacity-90'
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={clsx('flex h-11 w-11 items-center justify-center rounded-xl', categoryStyles[business.category] ?? categoryStyles.Tech)}>
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-navy-900 group-hover:text-primary-700">{business.name}</h3>
            <p className="text-xs text-navy-400">{business.category} · {business.location}</p>
          </div>
        </div>
        {locked ? <ScoreBadge score={business.aiScore} /> : business.status && <StatusBadge status={business.status} />}
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-navy-500">{business.description}</p>

      <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-navy-50/70 p-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-navy-400">Ask</p>
          <p className="text-sm font-bold text-navy-900">{formatCurrency(business.askAmount, true)}</p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-navy-400">Equity</p>
          <p className="text-sm font-bold text-navy-900">{business.equity}%</p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-navy-400">Revenue (Mo)</p>
          <p className="text-sm font-bold text-navy-900">₹{formatCompact(business.monthlyRevenue)}</p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-navy-400">AI Score</p>
          <p className={clsx('text-sm font-bold', business.aiScore >= 85 ? 'text-emerald-600' : business.aiScore >= 70 ? 'text-primary-600' : 'text-amber-600')}>
            {business.aiScore}/100
          </p>
        </div>
      </div>
    </div>
  );
}

export { CardSkeleton as BusinessCardSkeleton };
