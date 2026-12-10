import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  AlertTriangle, ArrowRight, CheckCircle2, CloudUpload, Film, Lightbulb, Sparkles, Star,
} from 'lucide-react';
import * as apiClient from '@/api';
import type { AiFeedback } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Feedback';
import { ScoreBadge } from '@/components/ui/Badge';
import { clsx } from '@/lib/clsx';

export default function PitchUploadPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const fileInput = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedBusinessId, setSelectedBusinessId] = useState('');
  const [feedback, setFeedback] = useState<AiFeedback | null>(null);

  const businesses = useQuery({
    queryKey: ['businesses', 'mine-for-pitch', user?.id],
    queryFn: () => apiClient.getBusinesses({ founderId: user?.id }),
  });
  const liveBusinesses = (businesses.data ?? []).filter((b) => b.status === 'LIVE' || b.status === 'PENDING');

  const analyze = useMutation({
    mutationFn: () => apiClient.requestAiFeedback(selectedBusinessId, selectedFile?.name ?? 'pitch.mp4'),
    onSuccess: setFeedback,
  });

  const goLive = useMutation({
    mutationFn: () => apiClient.setBusinessStatus(selectedBusinessId, 'LIVE'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['businesses'] });
      navigate('/founder');
    },
  });

  const onPick = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('video/')) return;
    setSelectedFile(file);
    setFeedback(null);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-navy-900">Pitch upload</h2>
        <p className="mt-1 text-sm text-navy-400">Upload a 2–4 minute video pitch. Our AI reviews delivery, clarity and market fit instantly.</p>
      </div>

      <Card>
        <CardHeader title="Select business" subtitle="Which business does this pitch belong to?" />
        <CardBody>
          {businesses.isLoading ? (
            <Skeleton className="h-11 w-full" />
          ) : liveBusinesses.length === 0 ? (
            <p className="text-sm text-navy-400">Create a business first — your pitch must be attached to a business profile.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {liveBusinesses.map((b) => (
                <button
                  key={b.id}
                  onClick={() => { setSelectedBusinessId(b.id); setFeedback(null); }}
                  className={clsx(
                    'flex items-center justify-between rounded-xl border-2 px-4 py-3 text-left transition-all',
                    selectedBusinessId === b.id ? 'border-primary-600 bg-primary-50' : 'border-navy-200 hover:border-navy-300'
                  )}
                >
                  <div>
                    <p className="text-sm font-semibold text-navy-900">{b.name}</p>
                    <p className="text-xs text-navy-400">{b.category}</p>
                  </div>
                  {selectedBusinessId === b.id && <CheckCircle2 className="h-5 w-5 text-primary-600" />}
                </button>
              ))}
            </div>
          )}
        </CardBody>
      </Card>

      <Card>
        <CardHeader title="Video pitch" subtitle="MP4 or MOV up to 500MB. Record horizontally, good lighting, clear audio." />
        <CardBody>
          <div
            onClick={() => fileInput.current?.click()}
            className={clsx(
              'flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors',
              selectedFile ? 'border-teal-400 bg-teal-50/50' : 'border-navy-200 bg-navy-50/50 hover:border-primary-400 hover:bg-primary-50/40'
            )}
          >
            <input
              ref={fileInput}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => onPick(e.target.files?.[0])}
            />
            {selectedFile ? (
              <>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-600">
                  <Film className="h-6 w-6" />
                </div>
                <p className="mt-3 text-sm font-semibold text-navy-900">{selectedFile.name}</p>
                <p className="mt-1 text-xs text-navy-400">{(selectedFile.size / (1024 * 1024)).toFixed(1)} MB — click to replace</p>
              </>
            ) : (
              <>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                  <CloudUpload className="h-6 w-6" />
                </div>
                <p className="mt-3 text-sm font-semibold text-navy-900">Click to upload your pitch video</p>
                <p className="mt-1 text-xs text-navy-400">or drag and drop here</p>
              </>
            )}
          </div>
          <div className="mt-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-xs text-navy-400">AI analysis scores clarity, confidence and market fit, then produces a full feedback report.</p>
            <Button disabled={!selectedFile || !selectedBusinessId} loading={analyze.isPending} onClick={() => analyze.mutate()}>
              <Sparkles className="h-4 w-4" /> Analyze with AI
            </Button>
          </div>
        </CardBody>
      </Card>

      {analyze.isPending && (
        <Card>
          <CardBody className="space-y-3">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 animate-pulse text-primary-600" />
              <p className="text-sm font-medium text-navy-700">Analyzing your pitch — transcribing audio, scoring delivery and market fit…</p>
            </div>
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-5/6" />
            <Skeleton className="h-3 w-4/6" />
          </CardBody>
        </Card>
      )}

      {feedback && (
        <Card className="animate-fade-in-up">
          <CardHeader
            title="AI Feedback Report"
            subtitle="Instant analysis of your recorded pitch"
            action={<ScoreBadge score={feedback.score} />}
          />
          <CardBody className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Clarity', value: feedback.clarity },
                { label: 'Confidence', value: feedback.confidence },
                { label: 'Market Fit', value: feedback.marketFit },
              ].map((m) => (
                <div key={m.label} className="rounded-xl bg-navy-50 p-4 text-center">
                  <p className="text-2xl font-bold text-navy-900 tabular-nums">{m.value}</p>
                  <p className="mt-1 text-xs font-medium text-navy-400">{m.label}</p>
                </div>
              ))}
            </div>

            <p className="text-sm leading-relaxed text-navy-600">{feedback.summary}</p>

            <div className="grid gap-5 md:grid-cols-3">
              <FeedbackList icon={<Star className="h-4 w-4" />} tone="text-emerald-600 bg-emerald-50" title="Strengths" items={feedback.strengths} />
              <FeedbackList icon={<Lightbulb className="h-4 w-4" />} tone="text-amber-600 bg-amber-50" title="Improvements" items={feedback.improvements} />
              <FeedbackList icon={<AlertTriangle className="h-4 w-4" />} tone="text-red-600 bg-red-50" title="Risks" items={feedback.risks} />
            </div>
          </CardBody>
        </Card>
      )}

      <div className="flex flex-col-reverse items-center justify-between gap-3 border-t border-navy-100 pt-6 sm:flex-row">
        <p className="text-xs text-navy-400">Your pitch stays private until you choose to go live.</p>
        <Button
          size="lg"
          disabled={!feedback || !selectedBusinessId}
          loading={goLive.isPending}
          onClick={() => goLive.mutate()}
        >
          Submit & Go Live <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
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
