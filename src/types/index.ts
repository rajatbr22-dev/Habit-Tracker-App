export interface Habit {
  id: string;
  title: string;
  color: string;
  goal_frequency: number;
  created_at: string;
  updated_at: string;
}

export interface CheckIn {
  id: string;
  habit_id: string;
  date: string; // YYYY-MM-DD
  created_at: string;
}

export interface Streak {
  habit_id: string;
  current_streak: number;
  longest_streak: number;
  last_check_in_date: string | null;
}

export interface HabitAnalytics {
  habit_id: string;
  completionRate: number;
  totalCheckIns: number;
  streak: Streak;
}

export interface Review {
  id: string;
  rating: number;
}

export interface UserPlan {
  id: string;
  user_id: string;
  plan: 'free' | 'pro';
  stripe_customer_id?: string;
  stripe_subscription_id?: string;
  expires_at?: number;
}

export interface ApiError extends Error {
  status?: number;
  data?: any;
}
