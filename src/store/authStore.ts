import { create } from 'zustand';
import { authApi } from '../services/api/authApi';

interface AuthState {
  isAuthenticated: boolean;
  user: any | null;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
  setAuth: (isAuth: boolean, user?: any) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  login: async (email, pass) => {
    const data = await authApi.login(email, pass);
    set({ isAuthenticated: true, user: data.user });
  },
  logout: async () => {
    await authApi.logout();
    set({ isAuthenticated: false, user: null });
  },
  setAuth: (isAuth, user) => set({ isAuthenticated: isAuth, user }),
}));
