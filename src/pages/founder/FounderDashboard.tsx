import { Link } from 'react-router-dom';
import { Building2, Handshake, PlusCircle, Video, Wallet } from 'lucide-react';
import { useBusinesses, useOffers, useFounderStats } from '@/hooks/useQueries';
import { useAuth } from '@/hooks/useAuth';
import { KpiCard } from '@/components/ui/KpiCard';
import { StatusBadge, ScoreBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { KpiSkeleton, CardSkeleton, EmptyState } from '@/components/ui/Feedback';
import { formatCurrency, formatCompact, formatDate } from '@/lib/format';

export default function FounderDashboard() {
  const { user } = useAuth();
  const stats = useFounderStats();
  const businesses = useBusinesses({ founderId: user?.id });
  const offers = useOffers({ investorId: undefined });

  const myBusinessIds = (businesses.data ?? []).map((b) => b.id);
  const relevantOffers = (offers.data ?? []).filter((o) => myBusinessIds.includes(o.businessId));
  const pendingOffers = relevantOffers.filter((o) => o.status === 'PENDING');

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-navy-900">Welcome back, {user?.name.split(' ')[0]}</h2>
          <p className="mt-1 text-sm text-navy-400">Here is how your fundraising is going.</p>
        </div>
        <Link to="/founder/create">
          <Button><PlusCircle className="h-4 w-4" /> New business</Button>
        </Link>
      </div>

      {stats.isLoading ? (
        <KpiSkeleton />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard label="Total Businesses" value={String(stats.data?.totalBusinesses ?? 0)} icon={Building2} delta="+1 this quarter" />
          <KpiCard label="Active Pitches" value={String(stats.data?.activePitches ?? 0)} icon={Video} iconBg="bg-teal-50 text-teal-600" delta="Live to investors" />
          <KpiCard label="Offers Received" value={String(stats.data?.totalOffers ?? 0)} icon={Handshake} iconBg="bg-amber-50 text-amber-600" delta={`${pendingOffers.length} awaiting response`} deltaPositive={false} />
          <KpiCard label="Funds Raised" value={formatCurrency(stats.data?.totalFundsRaised ?? 0, true)} icon={Wallet} iconBg="bg-emerald-50 text-emerald-600" delta="All-time" />
        </div>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-navy-900">My Businesses</h3>
          <Link to="/founder/create" className="text-sm font-semibold text-primary-600 hover:text-primary-700">View all</Link>
        </div>
        {businesses.isLoading ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : (businesses.data ?? []).length === 0 ? (
          <EmptyState
            icon={<Building2 className="h-6 w-6" />}
            title="No businesses yet"
            description="Create your first business profile to start pitching to investors."
            action={<Link to="/founder/create"><Button>Create business</Button></Link>}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {businesses.data?.map((b) => (
              <div key={b.id} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-semibold text-navy-900">{b.name}</h4>
                    <p className="text-xs text-navy-400">{b.category} · {b.location}</p>
                  </div>
                  <StatusBadge status={b.status} />
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-navy-500">{b.description}</p>
                <div className="mt-4 flex items-center justify-between border-t border-navy-100 pt-3 text-sm">
                  <span className="font-semibold text-navy-900">
                    {formatCurrency(b.askAmount, true)} for {b.equity}%
                  </span>
                  <ScoreBadge score={b.aiScore} />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-navy-400">
                  <span>Rev ₹{formatCompact(b.monthlyRevenue)}/mo</span>
                  <span>Listed {formatDate(b.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {pendingOffers.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
          <div className="flex items-center gap-3">
            <Handshake className="h-5 w-5 text-amber-600" />
            <div className="flex-1">
              <h3 className="font-semibold text-navy-900">{pendingOffers.length} offer{pendingOffers.length > 1 ? 's' : ''} waiting for your response</h3>
              <p className="text-sm text-navy-500">Review incoming offers and accept or reject them from the offers page.</p>
            </div>
            <Link to="/founder/offers">
              <Button variant="secondary" size="sm">Review offers</Button>
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
