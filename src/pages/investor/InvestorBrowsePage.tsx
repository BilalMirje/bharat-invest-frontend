import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useBusinesses } from '@/hooks/useQueries';
import { BusinessCard, BusinessCardSkeleton } from '@/components/BusinessCard';
import { EmptyState } from '@/components/ui/Feedback';
import { Button } from '@/components/ui/Button';
import { clsx } from '@/lib/clsx';
import type { Category, BusinessStatus } from '@/types';

const CATEGORIES: Array<Category | 'All'> = ['All', 'Tech', 'Food', 'Health', 'Fintech'];
const SCORE_OPTIONS = [
  { label: 'Any score', value: 0 },
  { label: '70+', value: 70 },
  { label: '80+', value: 80 },
  { label: '90+', value: 90 },
];
const ASK_OPTIONS = [
  { label: 'Any ask', min: 0, max: Infinity },
  { label: 'Under ₹1 Cr', min: 0, max: 10000000 },
  { label: '₹1 Cr – ₹3 Cr', min: 10000000, max: 30000000 },
  { label: '₹3 Cr – ₹6 Cr', min: 30000000, max: 60000000 },
  { label: 'Above ₹6 Cr', min: 60000000, max: Infinity },
];

export default function InvestorBrowsePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');
  const [askIdx, setAskIdx] = useState(0);
  const [minScore, setMinScore] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const askRange = ASK_OPTIONS[askIdx];
  const filters = useMemo(
    () => ({
      status: ['LIVE', 'FUNDED'] as BusinessStatus[],
      category,
      minAsk: askRange.min,
      maxAsk: askRange.max === Infinity ? undefined : askRange.max,
      minScore: minScore || undefined,
      search: search.trim() || undefined,
    }),
    [category, askRange, minScore, search]
  );

  const { data, isLoading } = useBusinesses(filters);
  const activeFilterCount = (category !== 'All' ? 1 : 0) + (askIdx !== 0 ? 1 : 0) + (minScore !== 0 ? 1 : 0);

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-navy-400">Category</p>
        <div className="space-y-1">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={clsx(
                'w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors',
                category === c ? 'bg-primary-50 text-primary-700' : 'text-navy-500 hover:bg-navy-50'
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-navy-400">Ask amount</p>
        <div className="space-y-1">
          {ASK_OPTIONS.map((opt, i) => (
            <button
              key={opt.label}
              onClick={() => setAskIdx(i)}
              className={clsx(
                'w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors',
                askIdx === i ? 'bg-primary-50 text-primary-700' : 'text-navy-500 hover:bg-navy-50'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-navy-400">AI score</p>
        <div className="grid grid-cols-2 gap-2">
          {SCORE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setMinScore(opt.value)}
              className={clsx(
                'rounded-lg border px-3 py-2 text-sm font-medium transition-colors',
                minScore === opt.value ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-navy-200 text-navy-500 hover:border-navy-300'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <Button
          variant="ghost"
          size="sm"
          className="w-full"
          onClick={() => { setCategory('All'); setAskIdx(0); setMinScore(0); }}
        >
          Clear all filters ({activeFilterCount})
        </Button>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-navy-900">Browse businesses</h2>
        <p className="mt-1 text-sm text-navy-400">Verified startups currently raising on BharatInvest.</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-300" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or description…"
            className="w-full rounded-xl border border-navy-200 bg-white py-2.5 pl-10 pr-4 text-sm text-navy-900 placeholder:text-navy-300 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
          />
        </div>
        <Button variant="outline" className="lg:hidden" onClick={() => setFiltersOpen(!filtersOpen)}>
          <SlidersHorizontal className="h-4 w-4" /> Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
        </Button>
      </div>

      <div className="flex gap-8">
        <aside className={clsx('w-64 shrink-0 self-start rounded-2xl border border-navy-100 bg-white p-5 shadow-card lg:block', filtersOpen ? 'block' : 'hidden')}>
          {filterPanel}
        </aside>

        <div className="min-w-0 flex-1">
          {isLoading ? (
            <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => <BusinessCardSkeleton key={i} />)}
            </div>
          ) : (data ?? []).length === 0 ? (
            <EmptyState
              icon={<Search className="h-6 w-6" />}
              title="No businesses match your filters"
              description="Try widening the ask range or clearing the category filter."
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
              {data?.map((b) => (
                <BusinessCard key={b.id} business={b} onClick={() => navigate(`/investor/business/${b.id}`)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
