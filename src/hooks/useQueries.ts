import { useQuery } from '@tanstack/react-query';
import * as apiClient from '@/api';

export function useBusinesses(filters: Parameters<typeof apiClient.getBusinesses>[0]) {
  return useQuery({ queryKey: ['businesses', filters], queryFn: () => apiClient.getBusinesses(filters) });
}

export function useBusiness(id: string) {
  return useQuery({ queryKey: ['business', id], queryFn: () => apiClient.getBusiness(id), enabled: !!id });
}

export function usePitch(businessId: string) {
  return useQuery({ queryKey: ['pitch', businessId], queryFn: () => apiClient.getPitch(businessId), enabled: !!businessId });
}

export function useFinancials(businessId: string) {
  return useQuery({ queryKey: ['financials', businessId], queryFn: () => apiClient.getFinancials(businessId), enabled: !!businessId });
}

export function useOffers(filters: Parameters<typeof apiClient.getOffers>[0]) {
  return useQuery({ queryKey: ['offers', filters], queryFn: () => apiClient.getOffers(filters) });
}

export function useFounderStats() {
  return useQuery({ queryKey: ['stats', 'founder'], queryFn: apiClient.getFounderStats });
}

export function useAdminStats() {
  return useQuery({ queryKey: ['stats', 'admin'], queryFn: apiClient.getAdminStats });
}

export function useAllUsers() {
  return useQuery({ queryKey: ['users'], queryFn: apiClient.getAllUsers });
}

export function useConversations() {
  return useQuery({ queryKey: ['conversations'], queryFn: apiClient.getConversations });
}
