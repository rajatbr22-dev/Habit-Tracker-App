import { apiClient } from './client';

export const subscriptionApi = {
  createCheckoutSession: async (planId: string): Promise<{ url: string }> => {
    const { data } = await apiClient.post('/subscriptions/checkout', { planId });
    return data; // returns { url: string } for Stripe checkout
  },
  getPlanStatus: async (): Promise<{ plan: 'free'|'pro', expiresAt: number | null }> => {
    const { data } = await apiClient.get('/subscriptions/status');
    return data;
  },
  restorePurchase: async (): Promise<{ plan: 'free'|'pro', success: boolean }> => {
    const { data } = await apiClient.post('/subscriptions/restore');
    return data;
  }
};
