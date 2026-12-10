import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Handshake, MessageSquare } from 'lucide-react';
import { useOffers } from '@/hooks/useQueries';
import { useAuth } from '@/hooks/useAuth';
import { OfferStatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState, RowSkeleton } from '@/components/ui/Feedback';
import { formatCurrency, formatDate } from '@/lib/format';

export default function MyOffersPage() {
  const { user } = useAuth();
  const offers = useOffers({ investorId: user?.id });
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'ACCEPTED' | 'REJECTED'>('ALL');

  const list = (offers.data ?? []).filter((o) => statusFilter === 'ALL' || o.status === statusFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-navy-900">My offers</h2>
          <p className="mt-1 text-sm text-navy-400">Track every offer you have made and its current status.</p>
        </div>
        <div className="flex gap-2">
          {(['ALL', 'PENDING', 'ACCEPTED', 'REJECTED'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                statusFilter === s ? 'bg-navy-900 text-white' : 'bg-white text-navy-500 ring-1 ring-navy-200 hover:bg-navy-50'
              }`}
            >
              {s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {offers.isLoading ? (
        <RowSkeleton rows={4} />
      ) : list.length === 0 ? (
        <EmptyState
          icon={<Handshake className="h-6 w-6" />}
          title="No offers yet"
          description="Browse live businesses and make your first offer to a founder."
          action={<Link to="/investor"><Button>Browse businesses</Button></Link>}
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-navy-100 bg-navy-50/60 text-xs uppercase tracking-wide text-navy-400">
                  <th className="px-6 py-3.5 font-semibold">Business</th>
                  <th className="px-6 py-3.5 font-semibold">Amount</th>
                  <th className="px-6 py-3.5 font-semibold">Equity</th>
                  <th className="px-6 py-3.5 font-semibold">Made on</th>
                  <th className="px-6 py-3.5 font-semibold">Status</th>
                  <th className="px-6 py-3.5 font-semibold" />
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-50">
                {list.map((offer) => (
                  <tr key={offer.id} className="transition-colors hover:bg-navy-50/40">
                    <td className="px-6 py-4">
                      <Link to={`/investor/business/${offer.businessId}`} className="font-semibold text-navy-900 hover:text-primary-700">
                        {offer.businessName}
                      </Link>
                      <p className="mt-0.5 max-w-xs truncate text-xs text-navy-400">{offer.message}</p>
                    </td>
                    <td className="px-6 py-4 font-semibold tabular-nums text-navy-900">{formatCurrency(offer.amount)}</td>
                    <td className="px-6 py-4 tabular-nums text-navy-700">{offer.equity}%</td>
                    <td className="px-6 py-4 text-navy-400">{formatDate(offer.createdAt)}</td>
                    <td className="px-6 py-4"><OfferStatusBadge status={offer.status} /></td>
                    <td className="px-6 py-4 text-right">
                      <Button size="sm" variant="ghost">
                        <MessageSquare className="h-3.5 w-3.5" /> Chat
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
