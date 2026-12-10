import type { Role, User } from '@/types';

export function resolveMockRole(email: string): Role {
  const e = email.toLowerCase();
  if (e.includes('admin')) return 'ADMIN';
  if (e.includes('invest')) return 'INVESTOR';
  return 'FOUNDER';
}

export function mockCurrentUser(email?: string): User {
  const role = email ? resolveMockRole(email) : 'FOUNDER';
  const idByRole: Record<Role, string> = {
    FOUNDER: 'u-founder-1',
    INVESTOR: 'u-investor-1',
    ADMIN: 'u-admin-1',
  };
  const nameByRole: Record<Role, string> = {
    FOUNDER: 'Arjun Mehta',
    INVESTOR: 'Kavita Desai',
    ADMIN: 'Platform Admin',
  };
  return {
    id: idByRole[role],
    name: role === 'FOUNDER' && email
      ? email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
      : nameByRole[role],
    email: email ?? 'arjun@dailybasket.in',
    role,
    verified: true,
    banned: false,
    joinedAt: '2025-01-12',
  };
}
