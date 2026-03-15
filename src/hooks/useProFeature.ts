import { usePlanStore } from './usePlanStore';

export type FeatureKey = 'ai_tips' | 'heatmap_history' | 'unlimited_habits' | 'cloud_sync' | 'analytics_advanced';

export const useProFeature = (featureKey: FeatureKey) => {
  const isProUser = usePlanStore((state) => state.isProUser);

  let allowed = false;
  let nudge = '';

  if (isProUser) {
    allowed = true;
  } else {
    switch (featureKey) {
      case 'unlimited_habits':
        // The check for 3 habits limit will be done by comparing with existing habits
        // but here we just return false if asking specifically for unlimited
        allowed = false;
        nudge = 'Upgrade to Pro to create unlimited habits.';
        break;
      case 'heatmap_history':
        allowed = false; // Limited to 30 days dynamically by component, this allows full history
        nudge = 'Upgrade to Pro to view your complete habit history.';
        break;
      case 'ai_tips':
        allowed = false;
        nudge = 'Unlock personalized AI coaching tips with Pro.';
        break;
      case 'cloud_sync':
        allowed = false;
        nudge = 'Enable cloud sync to protect your data with Pro.';
        break;
      case 'analytics_advanced':
        allowed = false;
        nudge = 'Dive deep into your habit trends with Pro Analytics.';
        break;
      default:
        allowed = false;
    }
  }

  return { allowed, nudge };
};
