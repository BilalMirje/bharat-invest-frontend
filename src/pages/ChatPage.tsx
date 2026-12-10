import { useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { MessageSquare, Send } from 'lucide-react';
import * as apiClient from '@/api';
import { useAuth } from '@/hooks/useAuth';
import { Avatar } from '@/components/ui/Avatar';
import { EmptyState, Skeleton } from '@/components/ui/Feedback';
import { formatDateTime } from '@/lib/format';
import { clsx } from '@/lib/clsx';

export default function ChatPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const conversations = useQuery({ queryKey: ['conversations'], queryFn: apiClient.getConversations });
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  const messages = useQuery({
    queryKey: ['messages', activeId],
    queryFn: () => apiClient.getMessages(activeId!),
    enabled: !!activeId,
  });

  const send = useMutation({
    mutationFn: () => apiClient.sendMessage(activeId!, draft.trim()),
    onSuccess: () => {
      setDraft('');
      queryClient.invalidateQueries({ queryKey: ['messages', activeId] });
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
    },
  });

  useEffect(() => {
    if (!activeId && conversations.data && conversations.data.length > 0) {
      setActiveId(conversations.data[0].id);
    }
  }, [conversations.data, activeId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.data]);

  const active = conversations.data?.find((c) => c.id === activeId);
  const isMine = (senderId: string) => senderId === user?.id;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-navy-900">Messages</h2>
        <p className="mt-1 text-sm text-navy-400">Talk directly with founders and investors about live deals.</p>
      </div>

      <div className="grid h-[calc(100vh-14rem)] min-h-[520px] overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card md:grid-cols-[320px_1fr]">
        {/* Conversation list */}
        <div className={clsx('flex flex-col border-r border-navy-100', activeId && 'hidden md:flex')}>
          <div className="border-b border-navy-100 px-5 py-4">
            <p className="text-sm font-semibold text-navy-900">Conversations</p>
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {conversations.isLoading ? (
              <div className="space-y-3 p-4">
                {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
              </div>
            ) : (conversations.data ?? []).length === 0 ? (
              <div className="p-6 text-center text-sm text-navy-400">No conversations yet.</div>
            ) : (
              conversations.data?.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveId(c.id)}
                  className={clsx(
                    'flex w-full items-start gap-3 border-b border-navy-50 px-5 py-4 text-left transition-colors hover:bg-navy-50/60',
                    activeId === c.id && 'bg-primary-50/70'
                  )}
                >
                  <Avatar name={c.participantName} size="md" src={c.participantAvatarUrl} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-navy-900">{c.participantName}</p>
                      {c.unreadCount > 0 && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-600 px-1.5 text-[11px] font-bold text-white">
                          {c.unreadCount}
                        </span>
                      )}
                    </div>
                    {c.businessContext && <p className="text-[11px] font-medium text-primary-600">{c.businessContext}</p>}
                    <p className="mt-0.5 truncate text-xs text-navy-400">{c.lastMessage}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Chat window */}
        <div className={clsx('flex min-w-0 flex-col', !activeId && 'hidden md:flex')}>
          {!active || !activeId ? (
            <div className="flex flex-1 items-center justify-center">
              <EmptyState icon={<MessageSquare className="h-6 w-6" />} title="Select a conversation" description="Pick a chat from the left to start messaging." className="border-0 bg-transparent" />
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 border-b border-navy-100 px-5 py-3.5">
                <Avatar name={active.participantName} size="sm" src={active.participantAvatarUrl} />
                <div>
                  <p className="text-sm font-semibold text-navy-900">{active.participantName}</p>
                  {active.businessContext && <p className="text-xs text-navy-400">Regarding: {active.businessContext}</p>}
                </div>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto scrollbar-thin px-5 py-5">
                {messages.isLoading ? (
                  Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-12 w-2/3" />)
                ) : (
                  (messages.data ?? []).map((m) => (
                    <div key={m.id} className={clsx('flex', isMine(m.senderId) ? 'justify-end' : 'justify-start')}>
                      <div
                        className={clsx(
                          'max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm',
                          isMine(m.senderId) ? 'rounded-br-md bg-primary-600 text-white' : 'rounded-bl-md bg-navy-100 text-navy-800'
                        )}
                      >
                        <p>{m.body}</p>
                        <p className={clsx('mt-1 text-[10px]', isMine(m.senderId) ? 'text-primary-200' : 'text-navy-400')}>
                          {formatDateTime(m.sentAt)}
                        </p>
                      </div>
                    </div>
                  ))
                )}
                <div ref={bottomRef} />
              </div>

              <form
                onSubmit={(e) => { e.preventDefault(); if (draft.trim()) send.mutate(); }}
                className="flex items-center gap-3 border-t border-navy-100 px-5 py-4"
              >
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type your message…"
                  className="flex-1 rounded-xl border border-navy-200 px-4 py-2.5 text-sm text-navy-900 placeholder:text-navy-300 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
                <button
                  type="submit"
                  disabled={!draft.trim() || send.isPending}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white transition-all hover:bg-primary-700 disabled:opacity-40 active:scale-95"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
