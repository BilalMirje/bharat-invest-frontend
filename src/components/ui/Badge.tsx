import type { ReactNode } from 'react';
import { clsx } from '@/lib/clsx';
import type { BusinessStatus, OfferStatus, Role } from '@/types';

type Tone = 'gray' | 'blue' | 'green' | 'amber' | 'red' | 'navy' | 'teal';

const tones: Record<Tone, string> = {
  gray: 'bg-navy-100 text-navy-600 ring-navy-200',
  blue: 'bg-primary-50 text-primary-700 ring-primary-200',
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  amber: 'bg-amber-50 text-amber-700 ring-amber-200',
  red: 'bg-red-50 text-red-700 ring-red-200',
  navy: 'bg-navy-900 text-white ring-navy-900',
  teal: 'bg-teal-50 text-teal-700 ring-teal-200',
};

const statusTones: Record<BusinessStatus, Tone> = {
  PENDING: 'amber',
  LIVE: 'blue',
  FUNDED: 'green',
  REJECTED: 'red',
};

const offerTones: Record<OfferStatus, Tone> = {
  PENDING: 'amber',
  ACCEPTED: 'green',
  REJECTED: 'red',
};

const roleTones: Record<Role, Tone> = {
  FOUNDER: 'blue',
  INVESTOR: 'teal',
  ADMIN: 'navy',
};

export function Badge({ tone = 'gray', children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: BusinessStatus }) {
  return <Badge tone={statusTones[status]}>{status.charAt(0) + status.slice(1).toLowerCase()}</Badge>;
}

export function OfferStatusBadge({ status }: { status: OfferStatus }) {
  return <Badge tone={offerTones[status]}>{status.charAt(0) + status.slice(1).toLowerCase()}</Badge>;
}

export function RoleBadge({ role }: { role: Role }) {
  return <Badge tone={roleTones[role]}>{role.charAt(0) + role.slice(1).toLowerCase()}</Badge>;
}

export function ScoreBadge({ score }: { score: number }) {
  const tone = score >= 85 ? 'green' : score >= 70 ? 'blue' : 'amber';
  return (
    <Badge tone={tone} className="tabular-nums">
      AI {score}
    </Badge>
  );
}
