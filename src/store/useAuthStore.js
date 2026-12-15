import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { authApi } from '../api/authApi.js';

let hydrationPromise;

export const useAuthStore = create(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      isHydrating: true,
      isLoggingIn: false,

      async login(credentials) {
        set({ isLoggingIn: true });
        try {
          const result = await authApi.login(credentials);
          if (!result?.accessToken || !result?.user) {
            throw new Error('Phản hồi đăng nhập không hợp lệ.');
          }
          set({ token: result.accessToken, user: result.user, isHydrating: false });
          return result.user;
        } finally {
          set({ isLoggingIn: false });
        }
      },

      async hydrateAuth() {
        if (hydrationPromise) return hydrationPromise;
        hydrationPromise = (async () => {
          try {
            const token = get().token;
            if (!token) {
              set({ user: null, isHydrating: false });
              return null;
            }

            set({ isHydrating: true });
            const user = await authApi.me();
            if (!user?.id || !user?.email || !user?.role) {
              throw new Error('Thông tin tài khoản trả về không hợp lệ.');
            }
            set({ user, isHydrating: false });
            return user;
          } catch {
            get().clearAuth();
            return null;
          } finally {
            set({ isHydrating: false });
            hydrationPromise = undefined;
          }
        })();
        return hydrationPromise;
      },

      clearAuth() {
        set({ token: null, user: null, isHydrating: false, isLoggingIn: false });
      },

      logout() {
        get().clearAuth();
      },
    }),
    {
      name: 'ecom-banhangonline-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ token: state.token, user: state.user }),
      version: 1,
    },
  ),
);
