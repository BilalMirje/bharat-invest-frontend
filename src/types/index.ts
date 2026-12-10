export type Role = 'FOUNDER' | 'INVESTOR' | 'ADMIN';

export type BusinessStatus = 'PENDING' | 'LIVE' | 'FUNDED' | 'REJECTED';

export type OfferStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED';

export type Category = 'Tech' | 'Food' | 'Health' | 'Fintech';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
  verified: boolean;
  banned: boolean;
  joinedAt: string;
}

export interface Business {
  id: string;
  name: string;
  category: Category;
  description: string;
  logoUrl?: string;
  askAmount: number;
  equity: number;
  monthlyRevenue: number;
  monthlyBurn: number;
  useOfFunds: string;
  competitors: string;
  tam: string;
  traction: string;
  status: BusinessStatus;
  aiScore: number;
  founderId: string;
  founderName: string;
  createdAt: string;
  location: string;
}

export interface Offer {
  id: string;
  businessId: string;
  businessName: string;
  investorId: string;
  investorName: string;
  amount: number;
  equity: number;
  message: string;
  status: OfferStatus;
  createdAt: string;
}

export interface AiFeedback {
  score: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  risks: string[];
  clarity: number;
  confidence: number;
  marketFit: number;
}

export interface Pitch {
  id: string;
  businessId: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  durationSeconds: number;
  feedback: AiFeedback;
  submittedAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  body: string;
  sentAt: string;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantRole: Role;
  participantAvatarUrl?: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  businessContext?: string;
}

export interface FinancialProjection {
  year: string;
  revenue: number;
  profit: number;
}

export interface UnitEconomics {
  metric: string;
  value: number;
  benchmark: number;
}

export interface AdminStats {
  totalUsers: number;
  totalFounders: number;
  totalInvestors: number;
  liveBusinesses: number;
  pendingApprovals: number;
}

export interface FounderStats {
  totalBusinesses: number;
  activePitches: number;
  totalOffers: number;
  totalFundsRaised: number;
}
