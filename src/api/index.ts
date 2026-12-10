import { api } from './client';
import { mockDb, delay } from './mockData';
import type {
  AdminStats,
  AiFeedback,
  Business,
  BusinessStatus,
  Category,
  Conversation,
  FounderStats,
  Message,
  Offer,
  OfferStatus,
  Pitch,
  Role,
  User,
} from '@/types';
import { mockCurrentUser } from './session';

const USE_MOCK = true;

function deepCopy<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function fakeId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

/* ---------------- Auth ---------------- */

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: Role;
}

export async function login(payload: LoginPayload): Promise<User> {
  if (!USE_MOCK) {
    const { data } = await api.post<{ user: User; token: string }>('/auth/login', payload);
    return data.user;
  }
  await delay(700);
  const existing = mockDb.users.find((u) => u.email.toLowerCase() === payload.email.toLowerCase());
  const user = existing ?? { ...mockCurrentUser(payload.email) };
  return user;
}

export async function register(payload: RegisterPayload): Promise<User> {
  if (!USE_MOCK) {
    const { data } = await api.post<{ user: User; token: string }>('/auth/register', payload);
    return data.user;
  }
  await delay(800);
  const user: User = {
    id: fakeId('u'),
    name: payload.name,
    email: payload.email,
    role: payload.role,
    verified: false,
    banned: false,
    joinedAt: new Date().toISOString().slice(0, 10),
  };
  mockDb.users.push(user);
  return user;
}

/* ---------------- Businesses ---------------- */

export async function getBusinesses(filters?: {
  category?: Category | 'All';
  minAsk?: number;
  maxAsk?: number;
  minScore?: number;
  search?: string;
  status?: BusinessStatus[];
  founderId?: string;
}): Promise<Business[]> {
  if (!USE_MOCK) {
    const { data } = await api.get<Business[]>('/businesses', { params: filters });
    return data;
  }
  await delay(500);
  let list = deepCopy(mockDb.businesses);
  if (filters?.founderId) list = list.filter((b) => b.founderId === filters.founderId);
  if (filters?.status) list = list.filter((b) => filters.status!.includes(b.status));
  if (filters?.category && filters.category !== 'All') list = list.filter((b) => b.category === filters.category);
  if (filters?.minAsk != null) list = list.filter((b) => b.askAmount >= filters.minAsk!);
  if (filters?.maxAsk != null) list = list.filter((b) => b.askAmount <= filters.maxAsk!);
  if (filters?.minScore != null) list = list.filter((b) => b.aiScore >= filters.minScore!);
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    list = list.filter((b) => b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q));
  }
  return list;
}

export async function getBusiness(id: string): Promise<Business> {
  if (!USE_MOCK) {
    const { data } = await api.get<Business>(`/businesses/${id}`);
    return data;
  }
  await delay(400);
  const found = mockDb.businesses.find((b) => b.id === id);
  if (!found) throw new Error('Business not found');
  return deepCopy(found);
}

export async function createBusiness(payload: Omit<Business, 'id' | 'status' | 'aiScore' | 'founderId' | 'founderName' | 'createdAt'>): Promise<Business> {
  if (!USE_MOCK) {
    const { data } = await api.post<Business>('/businesses', payload);
    return data;
  }
  await delay(900);
  const business: Business = {
    ...payload,
    id: fakeId('b'),
    status: 'PENDING',
    aiScore: 70 + Math.floor(Math.random() * 25),
    founderId: mockDb.currentUserId,
    founderName: 'Arjun Mehta',
    createdAt: new Date().toISOString().slice(0, 10),
  };
  mockDb.businesses.push(business);
  return deepCopy(business);
}

export async function setBusinessStatus(id: string, status: BusinessStatus): Promise<Business> {
  if (!USE_MOCK) {
    const { data } = await api.patch<Business>(`/businesses/${id}/status`, { status });
    return data;
  }
  await delay(400);
  const b = mockDb.businesses.find((x) => x.id === id);
  if (!b) throw new Error('Business not found');
  b.status = status;
  return deepCopy(b);
}

export async function deleteBusiness(id: string): Promise<void> {
  if (!USE_MOCK) {
    await api.delete(`/businesses/${id}`);
    return;
  }
  await delay(400);
  const idx = mockDb.businesses.findIndex((b) => b.id === id);
  if (idx >= 0) mockDb.businesses.splice(idx, 1);
}

/* ---------------- Pitches & AI ---------------- */

export async function getPitch(businessId: string): Promise<Pitch | null> {
  if (!USE_MOCK) {
    const { data } = await api.get<Pitch | null>(`/businesses/${businessId}/pitch`);
    return data;
  }
  await delay(500);
  if (mockDb.pitch.businessId !== businessId) return null;
  return deepCopy(mockDb.pitch);
}

export async function requestAiFeedback(_businessId: string, _videoName: string): Promise<AiFeedback> {
  if (!USE_MOCK) {
    const { data } = await api.post<AiFeedback>('/pitches/analyze', { businessId: _businessId, videoName: _videoName });
    return data;
  }
  await delay(1600);
  return deepCopy(mockDb.pitch.feedback);
}

/* ---------------- Offers ---------------- */

export async function getOffers(filters?: { investorId?: string; businessIds?: string[] }): Promise<Offer[]> {
  if (!USE_MOCK) {
    const { data } = await api.get<Offer[]>('/offers', { params: filters });
    return data;
  }
  await delay(500);
  let list = deepCopy(mockDb.offers);
  if (filters?.investorId) list = list.filter((o) => o.investorId === filters.investorId);
  if (filters?.businessIds) list = list.filter((o) => filters.businessIds!.includes(o.businessId));
  return list;
}

export async function createOffer(payload: { businessId: string; amount: number; equity: number; message: string }): Promise<Offer> {
  if (!USE_MOCK) {
    const { data } = await api.post<Offer>('/offers', payload);
    return data;
  }
  await delay(800);
  const business = mockDb.businesses.find((b) => b.id === payload.businessId);
  const offer: Offer = {
    ...payload,
    id: fakeId('o'),
    businessName: business?.name ?? 'Unknown',
    investorId: mockDb.currentUserId,
    investorName: 'Kavita Desai',
    status: 'PENDING',
    createdAt: new Date().toISOString().slice(0, 10),
  };
  mockDb.offers.push(offer);
  return deepCopy(offer);
}

export async function respondToOffer(id: string, status: OfferStatus): Promise<Offer> {
  if (!USE_MOCK) {
    const { data } = await api.patch<Offer>(`/offers/${id}`, { status });
    return data;
  }
  await delay(400);
  const offer = mockDb.offers.find((o) => o.id === id);
  if (!offer) throw new Error('Offer not found');
  offer.status = status;
  return deepCopy(offer);
}

/* ---------------- Stats ---------------- */

export async function getFounderStats(): Promise<FounderStats> {
  if (!USE_MOCK) {
    const { data } = await api.get<FounderStats>('/stats/founder');
    return data;
  }
  await delay(400);
  return mockDb.founderStats();
}

export async function getAdminStats(): Promise<AdminStats> {
  if (!USE_MOCK) {
    const { data } = await api.get<AdminStats>('/stats/admin');
    return data;
  }
  await delay(400);
  return mockDb.adminStats();
}

/* ---------------- Financials ---------------- */

export interface FinancialData {
  projections: { year: string; revenue: number; profit: number }[];
  unitEconomics: { metric: string; value: number; benchmark: number }[];
}

export async function getFinancials(businessId: string): Promise<FinancialData> {
  if (!USE_MOCK) {
    const { data } = await api.get<FinancialData>(`/businesses/${businessId}/financials`);
    return data;
  }
  await delay(500);
  const projections = mockDb.financialProjections[businessId] ?? {
    revenue: [4, 9, 18, 34, 58],
    profit: [-2, -0.6, 1.8, 5.4, 11],
  };
  const years = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'];
  const econ = mockDb.unitEconomics[businessId] ?? [
    { metric: 'GM %', value: 55, benchmark: 45 },
    { metric: 'CAC (₹)', value: 1200, benchmark: 1600 },
    { metric: 'LTV (₹)', value: 6400, benchmark: 4800 },
  ];
  return {
    projections: years.map((year, i) => ({ year, revenue: projections.revenue[i], profit: projections.profit[i] })),
    unitEconomics: econ,
  };
}

/* ---------------- Chat ---------------- */

export async function getConversations(): Promise<Conversation[]> {
  if (!USE_MOCK) {
    const { data } = await api.get<Conversation[]>('/conversations');
    return data;
  }
  await delay(450);
  return deepCopy(mockDb.conversations);
}

export async function getMessages(conversationId: string): Promise<Message[]> {
  if (!USE_MOCK) {
    const { data } = await api.get<Message[]>(`/conversations/${conversationId}/messages`);
    return data;
  }
  await delay(350);
  return deepCopy(mockDb.messages[conversationId] ?? []);
}

export async function sendMessage(conversationId: string, body: string): Promise<Message> {
  if (!USE_MOCK) {
    const { data } = await api.post<Message>(`/conversations/${conversationId}/messages`, { body });
    return data;
  }
  await delay(300);
  const message: Message = {
    id: fakeId('m'),
    conversationId,
    senderId: mockDb.currentUserId,
    senderName: 'Arjun Mehta',
    body,
    sentAt: new Date().toISOString(),
  };
  mockDb.messages[conversationId] = mockDb.messages[conversationId] ?? [];
  mockDb.messages[conversationId].push(message);
  const conv = mockDb.conversations.find((c) => c.id === conversationId);
  if (conv) {
    conv.lastMessage = body;
    conv.lastMessageAt = new Date().toISOString();
  }
  return message;
}

/* ---------------- Admin ---------------- */

export async function getAllUsers(): Promise<User[]> {
  if (!USE_MOCK) {
    const { data } = await api.get<User[]>('/admin/users');
    return data;
  }
  await delay(450);
  return deepCopy(mockDb.users);
}

export async function setUserFlag(id: string, patch: { verified?: boolean; banned?: boolean }): Promise<User> {
  if (!USE_MOCK) {
    const { data } = await api.patch<User>(`/admin/users/${id}`, patch);
    return data;
  }
  await delay(350);
  const user = mockDb.users.find((u) => u.id === id);
  if (!user) throw new Error('User not found');
  if (patch.verified != null) user.verified = patch.verified;
  if (patch.banned != null) user.banned = patch.banned;
  return deepCopy(user);
}
