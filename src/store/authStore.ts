import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from '@/src/utils/constants';
import type { User } from '@/src/types/auth';

interface AuthState {
  token: string | null;
  user: User | null;
  hydrated: boolean;
  setAuth: (user: User, token: string) => Promise<void>;
  hydrate: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  hydrated: false,

  setAuth: async (user, token) => {
    await SecureStore.setItemAsync(STORAGE_KEYS.token, token);
    await SecureStore.setItemAsync(STORAGE_KEYS.user, JSON.stringify(user));
    set({ user, token });
  },

  hydrate: async () => {
    try {
      const [token, userRaw] = await Promise.all([
        SecureStore.getItemAsync(STORAGE_KEYS.token),
        SecureStore.getItemAsync(STORAGE_KEYS.user)
      ]);

      const user = userRaw ? (JSON.parse(userRaw) as User) : null;
      set({ token, user, hydrated: true });
    } catch {
      set({ token: null, user: null, hydrated: true });
    }
  },

  logout: async () => {
    await SecureStore.deleteItemAsync(STORAGE_KEYS.token);
    await SecureStore.deleteItemAsync(STORAGE_KEYS.user);
    set({ token: null, user: null });
  }
}));
