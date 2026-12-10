import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  AlertTriangle, ArrowLeft, Building2, Flame, Handshake, Lightbulb, MapPin, Star, Target, TrendingUp, Users,
} from 'lucide-react';
import * as apiClient from '@/api';
import { useBusiness, useFinancials, usePitch } from '@/hooks/useQueries';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge, ScoreBadge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Feedback';
import { ScoreGauge, SubScoreBar, ProjectionChart, UnitEconomicsChart } from '@/components/charts/FinancialCharts';
import { formatCurrency, formatCompact } from '@/lib/format';
import { clsx } from '@/lib/clsx';

const TABS = ['Overview', 'Financials', 'Pitch & AI'] as const;

export default function BusinessDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<(typeof TABS)[number]>('Overview');
  const [offerOpen, setOfferOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [equity, setEquity] = useState('');
  const [message, setMessage] = useState('');
  const [offerError, setOfferError] = useState('');

  const business = useBusiness(id ?? '');
  const financials = useFinancials(id ?? '');
  const pitch = usePitch(id ?? '');

  const makeOffer = useMutation({
    mutationFn: () =>
      apiClient.createOffer({
        businessId: id!,
        amount: Number(amount) * 100000,
        equity: Number(equity),
        message: message || 'Interested in this opportunity.',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['offers'] });
      setOfferOpen(false);
      setAmount('');
      setEquity('');
      setMessage('');
      navigate('/investor/offers');
    },
  });

  const b = business.data;

  const submitOffer = () => {
    const amt = Number(amount);
    const eq = Number(equity);
    if (!amt || amt <= 0) { setOfferError('Enter a valid offer amount (in lakh).'); return; }
    if (!eq || eq <= 0 || eq > 100) { setOfferError('Enter valid equity (1–100%).'); return; }
    setOfferError('');
    makeOffer.mutate();
  };

  if (business.isLoading) {
    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="rounded-2xl border border-navy-100 bg-white p-8 shadow-card">
          <Skeleton className="h-14 w-14 rounded-xl" />
          <Skeleton className="mt-4 h-6 w-72" />
          <Skeleton className="mt-2 h-4 w-48" />
          <div className="mt-6 flex gap-3">
            <Skeleton className="h-10 w-32 rounded-xl" />
            <Skeleton className="h-10 w-24 rounded-xl" />
          </div>
        </div>
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }

  if (business.isError || !b) {
    return (
      <div className="mx-auto max-w-md py-20 text-center">
        <p className="text-lg font-semibold text-navy-900">Business not found</p>
        <p className="mt-2 text-sm text-navy-400">It may have been removed or is no longer live.</p>
        <Button className="mt-6" onClick={() => navigate('/investor')}>Back to browse</Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <button onClick={() => navigate('/investor')} className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-400 transition-colors hover:text-navy-700">
        <ArrowLeft className="h-4 w-4" /> All businesses
      </button>

      {/* Header */}
      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-glow">
              <Building2 className="h-7 w-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-bold tracking-tight text-navy-900">{b.name}</h2>
                <StatusBadge status={b.status} />
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-navy-400">
                <span className="inline-flex items-center gap-1"><Building2 className="h-3.5 w-3.5" /> {b.category}</span>
                <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {b.location}</span>
                <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {b.founderName}</span>
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                <span className="rounded-lg bg-navy-50 px-3 py-1.5 font-semibold text-navy-900">Ask {formatCurrency(b.askAmount)}</span>
                <span className="rounded-lg bg-navy-50 px-3 py-1.5 font-semibold text-navy-900">Equity {b.equity}%</span>
                <ScoreBadge score={b.aiScore} />
              </div>
            </div>
          </div>
          <Button size="lg" className="shrink-0" onClick={() => setOfferOpen(true)}>
            <Handshake className="h-4 w-4" /> Make Offer
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-navy-100">
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={clsx(
                'relative whitespace-nowrap px-4 py-3 text-sm font-semibold transition-colors',
                tab === t ? 'text-primary-700' : 'text-navy-400 hover:text-navy-700'
              )}
            >
              {t}
              {tab === t && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary-600" />}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      {tab === 'Overview' && (
        <div className="grid gap-6 animate-fade-in lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
              <h3 className="font-semibold text-navy-900">About the business</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">{b.description}</p>
            </section>
            <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
              <h3 className="flex items-center gap-2 font-semibold text-navy-900"><TrendingUp className="h-4 w-4 text-emerald-500" /> Traction</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">{b.traction}</p>
            </section>
            <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
              <h3 className="flex items-center gap-2 font-semibold text-navy-900"><Target className="h-4 w-4 text-primary-600" /> Use of funds</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">{b.useOfFunds}</p>
            </section>
          </div>
          <div className="space-y-6">
            <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
              <h3 className="flex items-center gap-2 font-semibold text-navy-900"><Flame className="h-4 w-4 text-red-500" /> Monthly economics</h3>
              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-navy-400">Revenue</span>
                  <span className="font-semibold text-emerald-600">₹{formatCompact(b.monthlyRevenue)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-navy-400">Burn</span>
                  <span className="font-semibold text-red-500">₹{formatCompact(b.monthlyBurn)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-navy-100 pt-4">
                  <span className="text-sm text-navy-400">Net (mo)</span>
                  <span className={clsx('font-bold', b.monthlyRevenue - b.monthlyBurn >= 0 ? 'text-emerald-600' : 'text-red-500')}>
                    ₹{formatCompact(b.monthlyRevenue - b.monthlyBurn)}
                  </span>
                </div>
              </div>
            </section>
            <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
              <h3 className="font-semibold text-navy-900">Competitors</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">{b.competitors}</p>
            </section>
            <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
              <h3 className="font-semibold text-navy-900">Market (TAM)</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">{b.tam}</p>
            </section>
          </div>
        </div>
      )}

      {tab === 'Financials' && (
        <div className="space-y-6 animate-fade-in">
          <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-navy-900">5-Year projection</h3>
                <p className="text-xs text-navy-400">Projected revenue and profit, in ₹ lakh</p>
              </div>
            </div>
            {financials.isLoading ? <Skeleton className="mt-4 h-72 w-full" /> : <div className="mt-4"><ProjectionChart data={financials.data!.projections} /></div>}
          </section>
          <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
            <h3 className="font-semibold text-navy-900">Unit economics</h3>
            <p className="text-xs text-navy-400">This business vs. industry benchmark</p>
            {financials.isLoading ? <Skeleton className="mt-4 h-72 w-full" /> : <div className="mt-4"><UnitEconomicsChart data={financials.data!.unitEconomics} /></div>}
          </section>
        </div>
      )}

      {tab === 'Pitch & AI' && (
        <div className="grid gap-6 animate-fade-in lg:grid-cols-5">
          <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card lg:col-span-2">
            <h3 className="font-semibold text-navy-900">Video pitch</h3>
            {pitch.isLoading ? (
              <Skeleton className="mt-4 aspect-video w-full rounded-xl" />
            ) : pitch.data ? (
              <>
                <video controls className="mt-4 aspect-video w-full rounded-xl bg-navy-950" poster={pitch.data.thumbnailUrl}>
                  <source src={pitch.data.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <p className="mt-2 text-xs text-navy-400">
                  Duration {Math.floor(pitch.data.durationSeconds / 60)}:{String(pitch.data.durationSeconds % 60).padStart(2, '0')} · Submitted {pitch.data.submittedAt}
                </p>
              </>
            ) : (
              <p className="mt-4 rounded-xl border border-dashed border-navy-200 px-4 py-10 text-center text-sm text-navy-400">
                The founder has not uploaded a video pitch yet.
              </p>
            )}
          </section>

          <section className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card lg:col-span-3">
            <h3 className="font-semibold text-navy-900">AI Feedback Report</h3>
            {pitch.isLoading ? (
              <div className="mt-4 space-y-3">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-5/6" />
                <Skeleton className="h-24 w-full" />
              </div>
            ) : pitch.data ? (
              <div className="mt-4 space-y-6">
                <div className="flex flex-col items-center gap-6 sm:flex-row">
                  <ScoreGauge score={pitch.data.feedback.score} />
                  <div className="flex-1 space-y-3">
                    <SubScoreBar label="Clarity" value={pitch.data.feedback.clarity} />
                    <SubScoreBar label="Confidence" value={pitch.data.feedback.confidence} />
                    <SubScoreBar label="Market Fit" value={pitch.data.feedback.marketFit} />
                  </div>
                </div>
                <p className="rounded-xl bg-navy-50 p-4 text-sm leading-relaxed text-navy-600">{pitch.data.feedback.summary}</p>
                <div className="grid gap-5 md:grid-cols-3">
                  <FeedbackList icon={<Star className="h-4 w-4" />} tone="text-emerald-600 bg-emerald-50" title="Strengths" items={pitch.data.feedback.strengths} />
                  <FeedbackList icon={<Lightbulb className="h-4 w-4" />} tone="text-amber-600 bg-amber-50" title="Improvements" items={pitch.data.feedback.improvements} />
                  <FeedbackList icon={<AlertTriangle className="h-4 w-4" />} tone="text-red-600 bg-red-50" title="Risks" items={pitch.data.feedback.risks} />
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm text-navy-400">No AI report available yet.</p>
            )}
          </section>
        </div>
      )}

      {/* Make offer modal */}
      <Modal
        open={offerOpen}
        onClose={() => setOfferOpen(false)}
        title={`Make an offer on ${b.name}`}
        subtitle={`Founder asked for ${formatCurrency(b.askAmount)} at ${b.equity}% equity`}
        footer={
          <>
            <Button variant="outline" onClick={() => setOfferOpen(false)}>Cancel</Button>
            <Button loading={makeOffer.isPending} onClick={submitOffer}>
              <Handshake className="h-4 w-4" /> Send offer
            </Button>
          </>
        }
      >
        <div className="space-y-5">
          {offerError && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{offerError}</div>}
          {makeOffer.isSuccess && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">Offer sent.</div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <Input label="Offer amount" type="number" prefix="₹" hint="in lakh" placeholder="e.g. 250" value={amount} onChange={(e) => setAmount(e.target.value)} />
            <Input label="Equity" type="number" placeholder="e.g. 10" hint="%" value={equity} onChange={(e) => setEquity(e.target.value)} />
          </div>
          <Textarea label="Message to founder" rows={3} placeholder="Why are you excited about this business? Any conditions?" value={message} onChange={(e) => setMessage(e.target.value)} />
          <p className="text-xs text-navy-400">Your offer is binding in intent — the founder accepts or rejects it in their dashboard.</p>
        </div>
      </Modal>
    </div>
  );
}

function FeedbackList({ icon, tone, title, items }: { icon: React.ReactNode; tone: string; title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-navy-100 p-4">
      <div className="flex items-center gap-2">
        <span className={clsx('flex h-7 w-7 items-center justify-center rounded-lg', tone)}>{icon}</span>
        <h4 className="text-sm font-semibold text-navy-900">{title}</h4>
      </div>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-xs leading-relaxed text-navy-500">
            <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-navy-300" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
