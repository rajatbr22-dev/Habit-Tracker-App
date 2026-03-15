import { create } from 'zustand';
import { Habit, CheckIn, Streak } from '../types';
import { habitApi } from '../services/api/habitApi';

/**
 * Since the architectural shift moves towards TanStack query being the source of truth 
 * for server data caching, this Zustand store can still manage local UI states explicitly loosely coupled,
 * or it can be entirely deprecated in favor of React Query hooks inside the components.
 * Keeping it here for local synchronous tracking aligned with the prompts.
 */
interface HabitState {
  activeHabitId: string | null;
  setActiveHabit: (id: string | null) => void;
}

export const useHabitStore = create<HabitState>((set) => ({
  activeHabitId: null,
  setActiveHabit: (id) => set({ activeHabitId: id })
}));
