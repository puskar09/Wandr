import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { login, register, getMe } from '../api/client';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      _hasHydrated: false,

      setHasHydrated: (state) => {
        set({ _hasHydrated: state });
      },

      login: async (email, password) => {
        set({ loading: true });
        try {
          const data = await login(email, password);
          localStorage.setItem('wandr-token', data.token);
          set({ user: data.user, token: data.token, isAuthenticated: true, loading: false });
          return data;
        } catch (error) {
          set({ loading: false });
          const errObj = error || {};
          const msg = String(errObj?.response?.data?.detail || errObj?.message || 'Login failed');
          throw new Error(msg);
        }
      },

      register: async (email, name, password) => {
        set({ loading: true });
        try {
          const data = await register(email, name, password);
          localStorage.setItem('wandr-token', data.token);
          set({ user: data.user, token: data.token, isAuthenticated: true, loading: false });
          return data;
        } catch (error) {
          set({ loading: false });
          const errObj = error || {};
          const msg = String(errObj?.response?.data?.detail || errObj?.message || 'Registration failed');
          throw new Error(msg);
        }
      },

      logout: () => {
        localStorage.removeItem('wandr-token');
        set({ user: null, token: null, isAuthenticated: false });
      },

      initAuth: async () => {
        if (!get()._hasHydrated) return;
        const token = localStorage.getItem('wandr-token');
        if (!token) return;
        try {
          const user = await getMe();
          set({ user, token, isAuthenticated: true });
        } catch {
          localStorage.removeItem('wandr-token');
        }
      },
    }),
    {
      name: 'wandr-auth',
      onRehydrateStorage: () => (state) => {
        if (state) state.setHasHydrated(true);
      },
    }
  )
);