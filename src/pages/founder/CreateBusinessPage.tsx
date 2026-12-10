import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Check, IndianRupee, Percent } from 'lucide-react';
import * as apiClient from '@/api';
import { Button } from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui/Input';
import { clsx } from '@/lib/clsx';
import type { Category } from '@/types';

const STEPS = ['Basic details', 'Financials', 'Market & competition', 'Review'];

const CATEGORIES: Category[] = ['Tech', 'Food', 'Health', 'Fintech'];

interface FormState {
  name: string;
  category: Category;
  location: string;
  description: string;
  askAmount: string;
  equity: string;
  monthlyRevenue: string;
  monthlyBurn: string;
  useOfFunds: string;
  competitors: string;
  tam: string;
  traction: string;
}

const initialForm: FormState = {
  name: '', category: 'Tech', location: '', description: '',
  askAmount: '', equity: '', monthlyRevenue: '', monthlyBurn: '',
  useOfFunds: '', competitors: '', tam: '', traction: '',
};

export default function CreateBusinessPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const mutation = useMutation({
    mutationFn: (payload: FormState) =>
      apiClient.createBusiness({
        name: payload.name,
        category: payload.category,
        location: payload.location,
        description: payload.description,
        askAmount: Number(payload.askAmount) * 100000,
        equity: Number(payload.equity),
        monthlyRevenue: Number(payload.monthlyRevenue) * 100000,
        monthlyBurn: Number(payload.monthlyBurn) * 100000,
        useOfFunds: payload.useOfFunds,
        competitors: payload.competitors,
        tam: payload.tam,
        traction: payload.traction,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['businesses'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      navigate('/founder');
    },
  });

  const set = (key: keyof FormState) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const validateStep = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (step === 0) {
      if (!form.name.trim()) e.name = 'Business name is required';
      if (!form.location.trim()) e.location = 'City is required';
      if (form.description.trim().length < 40) e.description = 'Describe your business in at least 40 characters';
    }
    if (step === 1) {
      if (!form.askAmount || Number(form.askAmount) <= 0) e.askAmount = 'Enter your ask in lakh';
      if (!form.equity || Number(form.equity) <= 0 || Number(form.equity) > 100) e.equity = 'Equity must be 1–100';
      if (!form.monthlyRevenue) e.monthlyRevenue = 'Enter monthly revenue';
      if (!form.monthlyBurn) e.monthlyBurn = 'Enter monthly burn';
    }
    if (step === 2) {
      if (!form.useOfFunds.trim()) e.useOfFunds = 'Explain how you will use the funds';
      if (!form.tam.trim()) e.tam = 'Describe your total addressable market';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = (e?: FormEvent) => {
    e?.preventDefault();
    if (!validateStep()) return;
    if (step === STEPS.length - 1) mutation.mutate(form);
    else setStep((s) => s + 1);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="text-2xl font-bold tracking-tight text-navy-900">Create your business</h2>
      <p className="mt-1 text-sm text-navy-400">Complete all steps to submit for admin approval. You can edit before it goes live.</p>

      {/* Stepper */}
      <div className="mt-8 flex items-center">
        {STEPS.map((label, i) => (
          <div key={label} className={clsx('flex items-center', i < STEPS.length - 1 && 'flex-1')}>
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={clsx(
                  'flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-colors',
                  i < step ? 'bg-emerald-500 text-white' : i === step ? 'bg-primary-600 text-white' : 'bg-navy-100 text-navy-400'
                )}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <span className={clsx('hidden text-xs font-medium sm:block', i <= step ? 'text-navy-900' : 'text-navy-400')}>{label}</span>
            </div>
            {i < STEPS.length - 1 && <div className={clsx('mx-3 h-0.5 flex-1 rounded', i < step ? 'bg-emerald-500' : 'bg-navy-100')} />}
          </div>
        ))}
      </div>

      <form onSubmit={next} className="mt-8 rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
        {step === 0 && (
          <div className="space-y-5 animate-fade-in">
            <Input label="Business name" required placeholder="e.g. DailyBasket" value={form.name} onChange={set('name')} error={errors.name} />
            <div className="grid gap-5 sm:grid-cols-2">
              <Select label="Category" value={form.category} onChange={set('category')}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
              <Input label="City" required placeholder="e.g. Bengaluru" value={form.location} onChange={set('location')} error={errors.location} />
            </div>
            <Textarea
              label="Business description" required rows={5}
              placeholder="What do you build, who is it for, and why does it win?"
              value={form.description} onChange={set('description')} error={errors.description}
            />
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5 animate-fade-in">
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                label="Ask amount" required prefix="₹" suffix-hint="in lakh"
                placeholder="e.g. 250 for ₹2.5 Cr"
                value={form.askAmount} onChange={set('askAmount')} error={errors.askAmount} type="number" min={1}
                icon={<IndianRupee className="h-4 w-4" />}
              />
              <Input
                label="Equity offered" required type="number" min={1} max={100}
                placeholder="e.g. 8" suffix-hint="%"
                value={form.equity} onChange={set('equity')} error={errors.equity}
                icon={<Percent className="h-4 w-4" />}
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Input label="Monthly revenue" required type="number" prefix="₹" suffix-hint="in lakh" placeholder="e.g. 85" value={form.monthlyRevenue} onChange={set('monthlyRevenue')} error={errors.monthlyRevenue} />
              <Input label="Monthly burn" required type="number" prefix="₹" suffix-hint="in lakh" placeholder="e.g. 32" value={form.monthlyBurn} onChange={set('monthlyBurn')} error={errors.monthlyBurn} />
            </div>
            <Textarea label="Traction summary" rows={3} placeholder="Key numbers: users, revenue growth, retention, partnerships…" value={form.traction} onChange={set('traction')} />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5 animate-fade-in">
            <Textarea label="Use of funds" required rows={3} placeholder="How will you deploy the capital? e.g. 45% expansion, 30% engineering…" value={form.useOfFunds} onChange={set('useOfFunds')} error={errors.useOfFunds} />
            <Textarea label="Competitors" rows={3} placeholder="Who else operates here, and why do you win?" value={form.competitors} onChange={set('competitors')} />
            <Textarea label="Total addressable market (TAM)" required rows={2} placeholder="Market size and your serviceable segment" value={form.tam} onChange={set('tam')} error={errors.tam} />
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in">
            <div className="rounded-xl bg-navy-50 p-5">
              <h4 className="font-semibold text-navy-900">{form.name || 'Untitled business'}</h4>
              <p className="text-sm text-navy-400">{form.category} · {form.location}</p>
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-navy-400">Ask</p><p className="font-semibold text-navy-900">₹{form.askAmount} lakh for {form.equity}%</p></div>
                <div><p className="text-navy-400">Monthly revenue</p><p className="font-semibold text-navy-900">₹{form.monthlyRevenue} lakh</p></div>
                <div><p className="text-navy-400">Monthly burn</p><p className="font-semibold text-navy-900">₹{form.monthlyBurn} lakh</p></div>
                <div><p className="text-navy-400">Runway</p><p className="font-semibold text-navy-900">{form.monthlyBurn && Number(form.monthlyBurn) > 0 ? `${Math.round(Number(form.askAmount) * 100000 / (Number(form.monthlyBurn) * 100000))} months` : '—'}</p></div>
              </div>
            </div>
            <p className="mt-4 text-sm text-navy-500">
              On submission, your business enters the admin approval queue. Once approved it goes live for investors, and you can upload your video pitch.
            </p>
            {mutation.isError && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                Something went wrong. Please try again.
              </div>
            )}
          </div>
        )}

        <div className="mt-8 flex justify-between border-t border-navy-100 pt-5">
          <Button type="button" variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          <Button type="submit" loading={mutation.isPending}>
            {step === STEPS.length - 1 ? 'Submit for approval' : 'Continue'} <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
