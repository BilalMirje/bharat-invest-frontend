import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Check, Handshake, MessageSquare, X } from 'lucide-react';
import * as apiClient from '@/api';
import { useAuth } from '@/hooks/useAuth';
import { useOffers, useBusinesses } from '@/hooks/useQueries';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { OfferStatusBadge } from '@/components/ui/Badge';
import { EmptyState, RowSkeleton } from '@/components/ui/Feedback';
import { Modal } from '@/components/ui/Modal';
import { Textarea } from '@/components/ui/Input';
import { formatCurrency, formatDate } from '@/lib/format';

export default function FounderOffersPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const businesses = useBusinesses({ founderId: user?.id });
  const myBusinessIds = (businesses.data ?? []).map((b) => b.id);
  const offers = useOffers({ businessIds: myBusinessIds });
  const [respondTo, setRespondTo] = useState<{ offerId: string; accept: boolean } | null>(null);
  const [reply, setReply] = useState('');

  const respond = useMutation({
    mutationFn: ({ offerId, accept }: { offerId: string; accept: boolean }) =>
      apiClient.respondToOffer(offerId, accept ? 'ACCEPTED' : 'REJECTED'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['offers'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      setRespondTo(null);
      setReply('');
    },
  });

  const list = offers.data ?? [];
  const sorted = [...list].sort((a, b) => (a.status === 'PENDING' ? -1 : 1) - (b.status === 'PENDING' ? -1 : 1));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-navy-900">Received offers</h2>
        <p className="mt-1 text-sm text-navy-400">Offers from investors on your listed businesses. Accept to proceed with diligence.</p>
      </div>

      {offers.isLoading || businesses.isLoading ? (
        <RowSkeleton rows={4} />
      ) : sorted.length === 0 ? (
        <EmptyState
          icon={<Handshake className="h-6 w-6" />}
          title="No offers yet"
          description="When investors make offers on your businesses, they will appear here. Make sure your pitch video is live."
        />
      ) : (
        <div className="space-y-4">
          {sorted.map((offer) => (
            <div key={offer.id} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <Avatar name={offer.investorName} />
                  <div>
                    <p className="font-semibold text-navy-900">{offer.investorName}</p>
                    <p className="text-xs text-navy-400">
                      offered <span className="font-semibold text-navy-900">{formatCurrency(offer.amount)}</span> for {offer.equity}% · {formatDate(offer.createdAt)}
                    </p>
                    <p className="mt-2 max-w-xl text-sm text-navy-500">“{offer.message}”</p>
                    <p className="mt-1.5 text-xs text-navy-400">Business: {offer.businessName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                  <OfferStatusBadge status={offer.status} />
                  {offer.status === 'PENDING' && (
                    <div className="flex gap-2">
                      <Button size="sm" variant="success" onClick={() => setRespondTo({ offerId: offer.id, accept: true })}>
                        <Check className="h-3.5 w-3.5" /> Accept
                      </Button>
                      <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50" onClick={() => setRespondTo({ offerId: offer.id, accept: false })}>
                        <X className="h-3.5 w-3.5" /> Reject
                      </Button>
                    </div>
                  )}
                  {offer.status === 'ACCEPTED' && (
                    <Button size="sm" variant="outline">
                      <MessageSquare className="h-3.5 w-3.5" /> Open chat
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={!!respondTo}
        onClose={() => setRespondTo(null)}
        title={respondTo?.accept ? 'Accept this offer?' : 'Reject this offer?'}
        subtitle={respondTo?.accept
          ? 'The investor will be notified and diligence will begin.'
          : 'The investor will be notified politely. You can always counter-offer later.'}
        footer={
          <>
            <Button variant="outline" onClick={() => setRespondTo(null)}>Cancel</Button>
            <Button
              variant={respondTo?.accept ? 'success' : 'danger'}
              loading={respond.isPending}
              onClick={() => respondTo && respond.mutate(respondTo)}
            >
              {respondTo?.accept ? 'Accept offer' : 'Reject offer'}
            </Button>
          </>
        }
      >
        <Textarea
          label="Optional reply message"
          rows={3}
          placeholder="e.g. Looking forward to the term sheet. Our data room opens Monday."
          value={reply}
          onChange={(e) => setReply(e.target.value)}
        />
      </Modal>
    </div>
  );
}
