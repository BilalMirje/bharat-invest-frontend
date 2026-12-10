import { Link } from 'react-router-dom';
import {
  ArrowRight, Building2, Lock, Play, Rocket, Search, ShieldCheck, TrendingUp, Users, Video, IndianRupee,
} from 'lucide-react';
import { PublicLayout } from '@/components/layout/DashboardLayout';
import { useBusinesses } from '@/hooks/useQueries';
import { Button } from '@/components/ui/Button';

const STEPS = [
  {
    icon: Video,
    title: 'Founders pitch',
    description: 'Create your business profile, upload a 3-minute video pitch, and get an instant AI feedback report on your delivery, clarity and market fit.',
  },
  {
    icon: ShieldCheck,
    title: 'Get verified & listed',
    description: 'Our team reviews every business before it goes live. Approved pitches appear in front of verified, serious investors across India.',
  },
  {
    icon: IndianRupee,
    title: 'Receive offers & fund',
    description: 'Investors browse, evaluate and make offers directly. Accept the terms you like, chat instantly, and close your round on-platform.',
  },
];

const STATS = [
  { label: 'Funds raised on platform', value: '₹412 Cr+' },
  { label: 'Verified investors', value: '2,800+' },
  { label: 'Startups funded', value: '460+' },
  { label: 'Avg. time to first offer', value: '9 days' },
];

export default function LandingPage() {
  const { data: businesses, isLoading } = useBusinesses({ status: ['LIVE'] });

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950">
        <div className="absolute inset-0" aria-hidden>
          <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-primary-600/25 blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-teal-500/15 blur-[110px]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-500/30 bg-primary-500/10 px-3.5 py-1.5 text-xs font-semibold text-primary-300 animate-fade-in">
              <Rocket className="h-3.5 w-3.5" />
              India's startup funding platform
            </div>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl animate-fade-in-up">
              Where bold ideas
              <br />
              meet <span className="bg-gradient-to-r from-primary-400 to-teal-400 bg-clip-text text-transparent">serious capital.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-200 animate-fade-in-up">
              BharatInvest connects India's most ambitious founders with a network of verified investors. Pitch on video, get AI-powered feedback, and raise your round — all in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 animate-fade-in-up">
              <Link to="/register">
                <Button size="lg" className="shadow-glow">
                  Raise funding <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="outline" className="border-navy-700 bg-navy-900/60 text-navy-100 hover:bg-navy-800 hover:text-white hover:border-navy-600">
                  Invest in startups
                </Button>
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-navy-300">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-teal-400" /> Verified investors only</span>
              <span className="inline-flex items-center gap-2"><TrendingUp className="h-4 w-4 text-teal-400" /> AI pitch scoring</span>
              <span className="inline-flex items-center gap-2"><Users className="h-4 w-4 text-teal-400" /> 12,000+ founders</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section id="stats" className="border-b border-navy-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-sm text-navy-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-600">How it works</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">From pitch to funded, in three steps</h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.title} className="relative rounded-2xl border border-navy-100 bg-white p-7 shadow-card transition-shadow hover:shadow-card-hover">
              <span className="absolute right-6 top-6 text-5xl font-extrabold text-navy-50 select-none">{i + 1}</span>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white shadow-glow">
                <step.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-navy-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-500">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live pitches showcase */}
      <section id="pitches" className="border-y border-navy-100 bg-slate-50/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary-600">Live pitches</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">On the table right now</h2>
              <p className="mt-2 max-w-xl text-sm text-navy-400">Full details, financials and pitch videos are visible to signed-in investors.</p>
            </div>
            <Link to="/register" className="shrink-0">
              <Button variant="outline">Unlock full access <ArrowRight className="h-4 w-4" /></Button>
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(isLoading ? Array.from({ length: 3 }) : (businesses ?? []).slice(0, 3)).map((_, i) => {
              const b = businesses?.[i];
              return (
                <div key={b?.id ?? i} className="relative overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
                  <div className="flex h-36 items-center justify-center bg-gradient-to-br from-navy-900 to-navy-800">
                    {b ? (
                      <div className="text-center">
                        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/10 backdrop-blur">
                          <Play className="h-5 w-5 text-white" />
                        </div>
                        <p className="mt-2 text-sm font-semibold text-white">{b.name}</p>
                      </div>
                    ) : (
                      <div className="h-8 w-40 animate-pulse rounded-lg bg-white/10" />
                    )}
                  </div>
                  <div className="p-5">
                    {b ? (
                      <>
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-medium text-navy-400">{b.category} · {b.location}</p>
                          <span className="inline-flex items-center gap-1 rounded-full bg-navy-900 px-2 py-0.5 text-[11px] font-semibold text-white">
                            <Lock className="h-3 w-3" /> Locked
                          </span>
                        </div>
                        <p className="mt-2 line-clamp-2 text-sm text-navy-500">{b.description}</p>
                        <div className="mt-4 flex items-center justify-between border-t border-navy-100 pt-3 text-sm">
                          <span className="font-semibold text-navy-900">Ask ₹{(b.askAmount / 10000000).toFixed(1)}Cr for {b.equity}%</span>
                          <span className="font-semibold text-emerald-600">AI {b.aiScore}</span>
                        </div>
                      </>
                    ) : (
                      <div className="space-y-2">
                        <div className="h-3 w-1/2 animate-pulse rounded bg-navy-100" />
                        <div className="h-3 w-full animate-pulse rounded bg-navy-100" />
                        <div className="h-3 w-2/3 animate-pulse rounded bg-navy-100" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl bg-navy-950 p-10">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary-600/30 blur-[90px]" aria-hidden />
            <Building2 className="h-9 w-9 text-primary-400" />
            <h3 className="mt-5 text-2xl font-bold text-white">Are you a founder?</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-navy-300">
              List your startup, pitch on video, and receive term sheets from India's most active early-stage investors. Average first offer in 9 days.
            </p>
            <Link to="/register">
              <Button className="mt-7">Start raising <ArrowRight className="h-4 w-4" /></Button>
            </Link>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-navy-100 bg-white p-10 shadow-card">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-teal-400/20 blur-[90px]" aria-hidden />
            <Search className="h-9 w-9 text-teal-500" />
            <h3 className="mt-5 text-2xl font-bold text-navy-900">Are you an investor?</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-navy-500">
              Browse verified, AI-scored startups with full financials and pitch videos. Make offers directly and track your pipeline in one dashboard.
            </p>
            <Link to="/register">
              <Button variant="secondary" className="mt-7">Start investing <ArrowRight className="h-4 w-4" /></Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
