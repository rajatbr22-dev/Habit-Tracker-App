import { create } from 'zustand';
import { subscriptionApi } from '../services/api/subscriptionApi';
import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV();

interface PlanState {
  plan: 'free' | 'pro';
  planExpiry: number | null;
  isProUser: boolean;
  isLoading: boolean;
  
  loadPlan: () => Promise<void>;
  checkout: (planId: string) => Promise<string>;
  restore: () => Promise<boolean>;
}

export const usePlanStore = create<PlanState>((set) => ({
  plan: 'free',
  planExpiry: null,
  isProUser: false,
  isLoading: true,

  loadPlan: async () => {
    try {
      set({ isLoading: true });
      // Fetch status from API
      const status = await subscriptionApi.getPlanStatus();
      
      const isProUser = status.plan === 'pro' && (!status.expiresAt || status.expiresAt > Date.now());
      
      set({ plan: status.plan, planExpiry: status.expiresAt, isProUser, isLoading: false });

      // Save to local mmkv
      storage.set('user_plan', JSON.stringify({
        plan: status.plan,
        expiresAt: status.expiresAt,
        isProUser
      }));
    } catch (e) {
      // Fallback to local
      const localPlanStr = storage.getString('user_plan');
      if (localPlanStr) {
        const localPlan = JSON.parse(localPlanStr);
        set({ plan: localPlan.plan as 'free'|'pro', planExpiry: localPlan.expiresAt, isProUser: localPlan.isProUser });
      }
      set({ isLoading: false });
    }
  },

  checkout: async (planId) => {
    const { url } = await subscriptionApi.createCheckoutSession(planId);
    return url;
  },

  restore: async () => {
    try {
      set({ isLoading: true });
      const { plan, success } = await subscriptionApi.restorePurchase();
      const isProUser = plan === 'pro';
      set({ plan, isProUser, isLoading: false });
      return success;
    } catch (e) {
      set({ isLoading: false });
      return false;
    }
  }
}));
