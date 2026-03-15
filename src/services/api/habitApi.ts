import { apiClient } from './client';
import { Habit, CheckIn, HabitAnalytics } from '../../types';

export const habitApi = {
  getHabits: async (): Promise<Habit[]> => {
    const { data } = await apiClient.get('/habits');
    return data;
  },
  
  createHabit: async (habit: Partial<Habit>): Promise<Habit> => {
    const { data } = await apiClient.post('/habits', habit);
    return data;
  },

  updateHabit: async (id: string, updates: Partial<Habit>): Promise<Habit> => {
    const { data } = await apiClient.patch(`/habits/${id}`, updates);
    return data;
  },

  deleteHabit: async (id: string): Promise<void> => {
    await apiClient.delete(`/habits/${id}`);
  },

  // Checkins
  getCheckIns: async (habitId: string): Promise<CheckIn[]> => {
    const { data } = await apiClient.get(`/habits/${habitId}/checkins`);
    return data;
  },

  checkIn: async (habitId: string, date: string): Promise<CheckIn> => {
    const { data } = await apiClient.post(`/habits/${habitId}/checkin`, { date });
    return data;
  },

  undoCheckIn: async (habitId: string, date: string): Promise<void> => {
    await apiClient.delete(`/habits/${habitId}/checkin/${date}`);
  },

  // Analytics
  getAnalytics: async (habitId: string): Promise<HabitAnalytics> => {
    const { data } = await apiClient.get(`/analytics/habit/${habitId}`);
    return data;
  },

  getOverviewInfo: async (): Promise<any> => {
    const { data } = await apiClient.get(`/analytics/overview`);
    return data;
  }
};
