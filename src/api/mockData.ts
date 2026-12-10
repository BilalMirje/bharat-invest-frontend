import type {
  AdminStats,
  Business,
  BusinessStatus,
  Category,
  Conversation,
  FounderStats,
  Message,
  Offer,
  Pitch,
  User,
} from '@/types';

const CURRENT_USER_ID = 'u-founder-1';

const users: User[] = [
  { id: 'u-founder-1', name: 'Arjun Mehta', email: 'arjun@dailybasket.in', role: 'FOUNDER', verified: true, banned: false, joinedAt: '2025-01-12' },
  { id: 'u-founder-2', name: 'Priya Nair', email: 'priya@mediloop.health', role: 'FOUNDER', verified: true, banned: false, joinedAt: '2025-02-03' },
  { id: 'u-founder-3', name: 'Rohit Sharma', email: 'rohit@fleetwise.dev', role: 'FOUNDER', verified: false, banned: false, joinedAt: '2025-03-18' },
  { id: 'u-founder-4', name: 'Sneha Kulkarni', email: 'sneha@brewkart.co', role: 'FOUNDER', verified: true, banned: false, joinedAt: '2025-04-22' },
  { id: 'u-founder-5', name: 'Vikram Rao', email: 'vikram@paisagear.in', role: 'FOUNDER', verified: true, banned: false, joinedAt: '2025-05-30' },
  { id: 'u-founder-6', name: 'Ananya Iyer', email: 'ananya@greenplate.io', role: 'FOUNDER', verified: false, banned: false, joinedAt: '2025-06-11' },
  { id: 'u-investor-1', name: 'Kavita Desai', email: 'kavita@orioncap.vc', role: 'INVESTOR', verified: true, banned: false, joinedAt: '2024-11-02' },
  { id: 'u-investor-2', name: 'Rajesh Malhotra', email: 'rajesh@lmvangelist.com', role: 'INVESTOR', verified: true, banned: false, joinedAt: '2024-12-15' },
  { id: 'u-investor-3', name: 'Neha Bhatt', email: 'neha@seedbharat.fund', role: 'INVESTOR', verified: true, banned: false, joinedAt: '2025-01-08' },
  { id: 'u-investor-4', name: 'David Fernandes', email: 'david@westbridgeangels.com', role: 'INVESTOR', verified: false, banned: false, joinedAt: '2025-02-27' },
  { id: 'u-investor-5', name: 'Meera Krishnan', email: 'meera@quantfolio.in', role: 'INVESTOR', verified: true, banned: false, joinedAt: '2025-03-14' },
  { id: 'u-admin-1', name: 'Platform Admin', email: 'admin@bharatinvest.in', role: 'ADMIN', verified: true, banned: false, joinedAt: '2024-10-01' },
];

const businesses: Business[] = [
  {
    id: 'b-1', name: 'DailyBasket', category: 'Food',
    description: 'DailyBasket is a hyperlocal grocery delivery platform for tier-2 and tier-3 Indian cities. We aggregate neighbourhood kirana stores onto a single 30-minute delivery network, giving them digital storefronts, inventory tooling and working-capital credit. In 14 months we have onboarded 1,200+ kiranas across Indore, Jaipur and Lucknow, processing over 85,000 orders per month with a 41% repeat rate.',
    askAmount: 25000000, equity: 8, monthlyRevenue: 8500000, monthlyBurn: 3200000,
    useOfFunds: '45% expansion into 8 new cities, 25% supply-chain and warehouse automation, 20% engineering hires, 10% brand marketing.',
    competitors: 'Blinkit, Zepto, BigBasket — but all three focus on metros. We win in tier-2/3 via kirana-first supply and 40% lower last-mile cost.',
    tam: '₹1.9 lakh crore Indian online grocery market by 2028, with tier-2/3 accounting for 38% of spend.',
    traction: '1,200+ partner stores, 85K orders/month, 41% 90-day repeat rate, order value up 3.2x in 12 months.',
    status: 'LIVE', aiScore: 87, founderId: 'u-founder-1', founderName: 'Arjun Mehta',
    createdAt: '2025-07-02', location: 'Indore',
  },
  {
    id: 'b-2', name: 'MediLoop Health', category: 'Health',
    description: 'MediLoop turns chronic disease management into a subscription. Patients with diabetes and hypertension get connected glucometers, AI-guided diet plans in 9 Indian languages, and teleconsults with endocrinologists — all reimbursable through employer health wallets. Clinical outcomes: 62% of users improved HbA1c within 6 months.',
    askAmount: 40000000, equity: 12, monthlyRevenue: 4200000, monthlyBurn: 2900000,
    useOfFunds: '40% clinical team expansion, 30% device manufacturing scale-up, 20% B2B sales for employer channel, 10% regulatory (CDSCO) compliance.',
    competitors: 'Practo (general telehealth), HealthifyMe (fitness). We are the only outcomes-linked chronic-care subscription with hardware.',
    tam: '₹77,000 crore chronic disease management market; 101M+ diabetics in India by 2030.',
    traction: '18,400 paying subscribers, 96% monthly retention, 32 employer contracts, 62% clinical improvement rate.',
    status: 'LIVE', aiScore: 91, founderId: 'u-founder-2', founderName: 'Priya Nair',
    createdAt: '2025-07-14', location: 'Bengaluru',
  },
  {
    id: 'b-3', name: 'FleetWise', category: 'Tech',
    description: 'FleetWise is a SaaS platform that gives small trucking operators (5–50 trucks) the fleet-management stack that big logistics firms have: GPS tracking, fuel-anomaly detection, driver compliance and digital freight booking. We plug a ₹4,000/year OBD device and a mobile app into trucks that today run entirely on WhatsApp and paper.',
    askAmount: 30000000, equity: 10, monthlyRevenue: 2800000, monthlyBurn: 2100000,
    useOfFunds: '50% product & AI (route optimisation), 30% sales to 2,000 new operators, 20% hardware inventory.',
    competitors: 'Locus (enterprise), Vahak (load board). We own the operator-side stack nobody serves below 50 trucks.',
    tam: '₹26,000 crore trucking operations software + telematics market; 7M commercial vehicles on Indian roads.',
    traction: '950 fleets onboarded, 41,000 vehicles tracked, 14% fuel-savings average, ₹3.4Cr ARR growing 19% MoM.',
    status: 'FUNDED', aiScore: 84, founderId: 'u-founder-3', founderName: 'Rohit Sharma',
    createdAt: '2025-06-20', location: 'Pune',
  },
  {
    id: 'b-4', name: 'BrewKart', category: 'Food',
    description: 'BrewKart is a D2C brand for specialty Indian coffee — farm-direct single-origin beans from Coorg and Chikmagalur, roasted to order and shipped within 48 hours. We run a coffee subscription engine with a tasting-quiz personalizer and supply cafés white-label roasted batches.',
    askAmount: 15000000, equity: 6, monthlyRevenue: 1900000, monthlyBurn: 1400000,
    useOfFunds: '40% roastery capacity, 30% D2C brand building, 20% subscription tech, 10% working capital.',
    competitors: 'Blue Tokai, Sleepy Owl — strong brands, but we win on farm-direct margins and B2B white-label contracts.',
    tam: '₹12,000 crore Indian coffee market, specialty segment growing 22% YoY.',
    traction: '26,000 direct customers, 5,100 active subscribers, 38% gross margin, NPS 71.',
    status: 'LIVE', aiScore: 76, founderId: 'u-founder-4', founderName: 'Sneha Kulkarni',
    createdAt: '2025-08-01', location: 'Bengaluru',
  },
  {
    id: 'b-5', name: 'PaisaGear', category: 'Fintech',
    description: 'PaisaGear is a digital lending infrastructure layer for India’s 64 million micro-entrepreneurs. Our underwriting engine scores street vendors and home businesses using cash-flow signals from UPI and GST filings, and embeds credit at the point of need inside partner apps — a B2B2C model with NBFC partners on the balance sheet.',
    askAmount: 60000000, equity: 15, monthlyRevenue: 7300000, monthlyBurn: 5100000,
    useOfFunds: '50% credit-line capital contribution, 30% data science and underwriting, 20% NBFC partnership & compliance.',
    competitors: 'Kissht, Lendingkart (D2C lending). We are infrastructure: 11 partner apps distribute our rails.',
    tam: '₹25 lakh crore MSME credit gap in India (RBI estimate).',
    traction: '₹38Cr disbursed, 11 distribution partners, 2.1% portfolio NPA, underwriting model at v4 with 89% precision.',
    status: 'LIVE', aiScore: 89, founderId: 'u-founder-5', founderName: 'Vikram Rao',
    createdAt: '2025-08-18', location: 'Mumbai',
  },
  {
    id: 'b-6', name: 'GreenPlate', category: 'Food',
    description: 'GreenPlate makes plant-based Indian staples — paneer, kebabs and curry bases — from millets and legumes, priced at parity with dairy. We sell through quick-commerce and modern trade across 6 cities, with a manufacturing line that is 100% indigenously built at 1/3 the capex of imported plants.',
    askAmount: 20000000, equity: 9, monthlyRevenue: 1200000, monthlyBurn: 1650000,
    useOfFunds: '45% manufacturing scale-up, 30% retail listing fees and trade marketing, 25% R&D for new SKUs.',
    competitors: 'Blue Tribe, Imagine Meats — premium priced at 2x dairy. We win on price parity and millet-based differentiation.',
    tam: '₹3,500 crore plant-based foods market projected by 2030.',
    traction: 'Listed in 240 stores, 11,200 monthly units, 4.6/5 rating, 3 retail chains in pilot.',
    status: 'PENDING', aiScore: 72, founderId: 'u-founder-6', founderName: 'Ananya Iyer',
    createdAt: '2025-09-05', location: 'Hyderabad',
  },
  {
    id: 'b-7', name: 'DocuMint AI', category: 'Tech',
    description: 'DocuMint AI automates legal document review for Indian SMEs — rent agreements, vendor contracts, NDAs and GST notices — with plain-language summaries in 12 languages and e-sign built in. We monetise per-document and via monthly SME plans bundled with chartered accountants.',
    askAmount: 18000000, equity: 10, monthlyRevenue: 900000, monthlyBurn: 1100000,
    useOfFunds: '40% AI engineering, 30% CA-partner channel, 20% legal corpus building, 10% infrastructure.',
    competitors: 'Manupatra, Vakilsearch (services-led). We are self-serve, per-document, 8x cheaper.',
    tam: '₹9,200 crore Indian legal services market; 63M SMEs generate 1B+ documents annually.',
    traction: '48,000 documents processed, 2,300 paying SMEs, 61% CA-partner MoM referral growth.',
    status: 'PENDING', aiScore: 81, founderId: 'u-founder-1', founderName: 'Arjun Mehta',
    createdAt: '2025-09-12', location: 'Delhi',
  },
  {
    id: 'b-8', name: 'NutriSchool', category: 'Health',
    description: 'NutriSchool partners with private schools to run nutrition and fitness programs: certified meals compliance, parent dashboards, annual health screening and sport-science coaching for grades 1–12. Schools pay per student per year; parents upgrade to premium care plans.',
    askAmount: 12000000, equity: 7, monthlyRevenue: 800000, monthlyBurn: 950000,
    useOfFunds: '50% school sales team, 30% platform build, 20% nutritionist network.',
    competitors: 'HealthSetGo — slower on tech. Our parent app drives 3x engagement and 28% premium conversion.',
    tam: '₹15,000 crore K-12 health & wellness spend across 250M students.',
    traction: '68 schools contracted, 41,000 students covered, 94% school renewal rate.',
    status: 'LIVE', aiScore: 78, founderId: 'u-founder-4', founderName: 'Sneha Kulkarni',
    createdAt: '2025-09-20', location: 'Chennai',
  },
];

const offers: Offer[] = [
  {
    id: 'o-1', businessId: 'b-1', businessName: 'DailyBasket',
    investorId: 'u-investor-1', investorName: 'Kavita Desai',
    amount: 25000000, equity: 10, message: 'Strong unit economics in tier-2. I want a slightly higher stake to lead the round.',
    status: 'PENDING', createdAt: '2025-10-02',
  },
  {
    id: 'o-2', businessId: 'b-1', businessName: 'DailyBasket',
    investorId: 'u-investor-3', investorName: 'Neha Bhatt',
    amount: 15000000, equity: 5, message: 'Happy to follow on at your terms. Love what you have built with the kirana network.',
    status: 'PENDING', createdAt: '2025-10-05',
  },
  {
    id: 'o-3', businessId: 'b-3', businessName: 'FleetWise',
    investorId: 'u-investor-2', investorName: 'Rajesh Malhotra',
    amount: 30000000, equity: 10, message: 'At ask. The fuel-anomaly data moat is real. Let us close this week.',
    status: 'ACCEPTED', createdAt: '2025-09-14',
  },
  {
    id: 'o-4', businessId: 'b-2', businessName: 'MediLoop Health',
    investorId: 'u-investor-5', investorName: 'Meera Krishnan',
    amount: 20000000, equity: 8, message: 'Outcomes data is compelling. Offer at a small discount to ask given hardware risk.',
    status: 'REJECTED', createdAt: '2025-09-28',
  },
  {
    id: 'o-5', businessId: 'b-2', businessName: 'MediLoop Health',
    investorId: 'u-investor-1', investorName: 'Kavita Desai',
    amount: 40000000, equity: 12, message: 'Leading your round at ask. We can intro three employer clients immediately.',
    status: 'PENDING', createdAt: '2025-10-08',
  },
  {
    id: 'o-6', businessId: 'b-5', businessName: 'PaisaGear',
    investorId: 'u-investor-2', investorName: 'Rajesh Malhotra',
    amount: 30000000, equity: 9, message: 'Infra plays compound well. Count me in at this allocation.',
    status: 'PENDING', createdAt: '2025-10-10',
  },
];

const pitch: Pitch = {
  id: 'p-1', businessId: 'b-1',
  videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  thumbnailUrl: undefined,
  durationSeconds: 187,
  submittedAt: '2025-09-30',
  feedback: {
    score: 87,
    summary:
      'A strong, well-structured pitch. The founder clearly articulates the kirana-first wedge in tier-2/3 cities, backs it with credible traction metrics, and presents a disciplined use of funds. Market sizing could be tighter and competitive risk discussion is light.',
    strengths: [
      'Exceptional clarity on target market — tier-2/3 cities with kirana-led supply is a credible, defensible wedge.',
      'Traction is quantified and verifiable: 1,200 stores, 85K orders/month, 41% repeat rate.',
      'Use of funds is specific and disciplined — expansion spend is tied to unit economics, not vanity metrics.',
      'Founder demonstrates deep domain familiarity with last-mile logistics costs.',
    ],
    improvements: [
      'TAM figure bundles organized and unorganized grocery; present the serviceable segment separately.',
      'Competitive response from Blinkit/Zepto entering tier-2 is not addressed — add a moat slide.',
      'Gross margin per order should be stated explicitly rather than implied through revenue.',
    ],
    risks: [
      'Quick-commerce majors have raised $2B+ and could subsidize entry into your cities.',
      'Kirana working-capital credit introduces balance-sheet exposure as you scale.',
      'Delivery fleet is currently 3PL-dependent; margin dilution risk at scale.',
    ],
    clarity: 92,
    confidence: 85,
    marketFit: 84,
  },
};

const financialProjections: Record<string, { revenue: number[]; profit: number[] }> = {
  'b-1': { revenue: [10.2, 24.5, 52, 96, 168], profit: [-3.8, -1.2, 4.6, 12.4, 27.5] },
  'b-2': { revenue: [5.1, 14.2, 33, 68, 118], profit: [-2.2, -0.8, 3.1, 9.8, 21.0] },
  'b-3': { revenue: [3.4, 10.5, 26, 54, 92], profit: [-1.9, 0.4, 4.2, 11.2, 19.8] },
  'b-4': { revenue: [2.3, 6.4, 14, 26, 44], profit: [-1.1, -0.3, 1.6, 4.2, 8.4] },
  'b-5': { revenue: [8.8, 30, 74, 150, 260], profit: [-4.4, -2, 6.8, 22, 48] },
  'b-6': { revenue: [1.4, 4.2, 10, 19, 34], profit: [-1.8, -1.2, -0.2, 2.1, 5.6] },
  'b-7': { revenue: [1.1, 4.8, 13, 28, 51], profit: [-1.3, -0.4, 2.4, 7.2, 15.4] },
  'b-8': { revenue: [1, 3.2, 8, 17, 31], profit: [-1.7, -0.9, 0.9, 3.6, 7.2] },
};

const unitEconomics: Record<string, { metric: string; value: number; benchmark: number }[]> = {
  'b-1': [
    { metric: 'AOV (₹)', value: 412, benchmark: 350 },
    { metric: 'GM %', value: 24, benchmark: 18 },
    { metric: 'CAC (₹)', value: 95, benchmark: 140 },
    { metric: 'LTV (₹)', value: 1150, benchmark: 800 },
    { metric: 'Orders/Mo', value: 85, benchmark: 40 },
  ],
  'b-2': [
    { metric: 'ARPU (₹)', value: 228, benchmark: 180 },
    { metric: 'GM %', value: 62, benchmark: 55 },
    { metric: 'CAC (₹)', value: 1850, benchmark: 2600 },
    { metric: 'LTV (₹)', value: 8200, benchmark: 5200 },
    { metric: 'Retention %', value: 96, benchmark: 85 },
  ],
  'b-3': [
    { metric: 'ARPU (₹)', value: 2980, benchmark: 2200 },
    { metric: 'GM %', value: 71, benchmark: 65 },
    { metric: 'CAC (₹)', value: 7400, benchmark: 9800 },
    { metric: 'LTV (₹)', value: 26800, benchmark: 18000 },
    { metric: 'NRR %', value: 118, benchmark: 100 },
  ],
};

const conversations: Conversation[] = [
  {
    id: 'c-1', participantId: 'u-investor-1', participantName: 'Kavita Desai', participantRole: 'INVESTOR',
    lastMessage: 'Can we schedule a call tomorrow at 11 AM to discuss the term sheet?', lastMessageAt: '2025-10-10T09:24:00Z',
    unreadCount: 2, businessContext: 'DailyBasket',
  },
  {
    id: 'c-2', participantId: 'u-investor-3', participantName: 'Neha Bhatt', participantRole: 'INVESTOR',
    lastMessage: 'The traction numbers look great. Sending our IC memo today.', lastMessageAt: '2025-10-09T15:40:00Z',
    unreadCount: 0, businessContext: 'DailyBasket',
  },
  {
    id: 'c-3', participantId: 'u-investor-2', participantName: 'Rajesh Malhotra', participantRole: 'INVESTOR',
    lastMessage: 'Congratulations on the accepted offer! Diligence docs coming your way.', lastMessageAt: '2025-10-08T11:02:00Z',
    unreadCount: 1, businessContext: 'FleetWise',
  },
  {
    id: 'c-4', participantId: 'u-investor-5', participantName: 'Meera Krishnan', participantRole: 'INVESTOR',
    lastMessage: 'What is your current gross margin per order?', lastMessageAt: '2025-10-07T18:15:00Z',
    unreadCount: 0, businessContext: 'DailyBasket',
  },
];

const messages: Record<string, Message[]> = {
  'c-1': [
    { id: 'm-1', conversationId: 'c-1', senderId: 'u-investor-1', senderName: 'Kavita Desai', body: 'Hi Arjun, I went through the DailyBasket deck twice this weekend. The kirana economics story is the strongest I have seen in this space.', sentAt: '2025-10-10T08:50:00Z' },
    { id: 'm-2', conversationId: 'c-1', senderId: CURRENT_USER_ID, senderName: 'Arjun Mehta', body: 'Thank you, Kavita. Happy to walk you through the cohort data in detail whenever convenient.', sentAt: '2025-10-10T08:55:00Z' },
    { id: 'm-3', conversationId: 'c-1', senderId: 'u-investor-1', senderName: 'Kavita Desai', body: 'One question — how sticky is the kirana supply side once a bigger player offers them credit?', sentAt: '2025-10-10T09:18:00Z' },
    { id: 'm-4', conversationId: 'c-1', senderId: 'u-investor-1', senderName: 'Kavita Desai', body: 'Can we schedule a call tomorrow at 11 AM to discuss the term sheet?', sentAt: '2025-10-10T09:24:00Z' },
  ],
  'c-2': [
    { id: 'm-5', conversationId: 'c-2', senderId: 'u-investor-3', senderName: 'Neha Bhatt', body: 'Arjun, the repeat rate of 41% is excellent for grocery. What drives it — assortment or price?', sentAt: '2025-10-09T15:12:00Z' },
    { id: 'm-6', conversationId: 'c-2', senderId: CURRENT_USER_ID, senderName: 'Arjun Mehta', body: 'Mostly assortment depth from local kiranas plus 15-min promise. Price is at parity, not a driver.', sentAt: '2025-10-09T15:21:00Z' },
    { id: 'm-7', conversationId: 'c-2', senderId: 'u-investor-3', senderName: 'Neha Bhatt', body: 'The traction numbers look great. Sending our IC memo today.', sentAt: '2025-10-09T15:40:00Z' },
  ],
  'c-3': [
    { id: 'm-8', conversationId: 'c-3', senderId: 'u-investor-2', senderName: 'Rajesh Malhotra', body: 'Congratulations on the accepted offer! Diligence docs coming your way.', sentAt: '2025-10-08T11:02:00Z' },
  ],
  'c-4': [
    { id: 'm-9', conversationId: 'c-4', senderId: 'u-investor-5', senderName: 'Meera Krishnan', body: 'What is your current gross margin per order?', sentAt: '2025-10-07T18:15:00Z' },
  ],
};

export const mockDb = {
  users,
  businesses,
  offers,
  pitch,
  conversations,
  messages,
  financialProjections,
  unitEconomics,
  currentUserId: CURRENT_USER_ID,
  adminStats: (): AdminStats => ({
    totalUsers: users.length,
    totalFounders: users.filter((u) => u.role === 'FOUNDER').length,
    totalInvestors: users.filter((u) => u.role === 'INVESTOR').length,
    liveBusinesses: businesses.filter((b) => b.status === 'LIVE').length,
    pendingApprovals: businesses.filter((b) => b.status === 'PENDING').length,
  }),
  founderStats: (): FounderStats => {
    const mine = businesses.filter((b) => b.founderId === CURRENT_USER_ID);
    const myOffers = offers.filter((o) => mine.some((b) => b.id === o.businessId));
    return {
      totalBusinesses: mine.length,
      activePitches: mine.filter((b) => b.status === 'LIVE').length,
      totalOffers: myOffers.length,
      totalFundsRaised: myOffers
        .filter((o) => o.status === 'ACCEPTED')
        .reduce((sum, o) => sum + o.amount, 0),
    };
  },
  businessStatuses: ['PENDING', 'LIVE', 'FUNDED', 'REJECTED'] as BusinessStatus[],
  categories: ['Tech', 'Food', 'Health', 'Fintech'] as Category[],
};

export function delay(ms = 600) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
