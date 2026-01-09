import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface User {
  id: string;
  email: string;
  fullName: string;
}

interface AuthState {
  // User data (persisted to localStorage)
  user: User | null;
  isAuthenticated: boolean;

  // UI state (NOT persisted)
  isLoading: boolean;
  error: string | null;

  // Token management
  getAccessToken: () => string | null;
  getRefreshToken: () => string | null;
  setTokens: (accessToken: string, refreshToken: string) => void;
  clearTokens: () => void;
  hasValidTokens: () => boolean;

  // User management
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearAuth: () => void;
  clearError: () => void;
}

const getCookie = (name: string): string | null => {
  if (typeof window === "undefined") return null;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift() || null;

  return null;
};

const setCookie = (name: string, value: string, days: number) => {
  if (typeof window === "undefined") return;
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = `expires=${date.toUTCString()}`;
  document.cookie = `${name}=${value}; ${expires}; path=/`;
};

const deleteCookie = (name: string): void => {
  if (typeof window === "undefined") return;
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};

const ACCESS_TOKEN_KEY = "accessToken";
const REFRESH_TOKEN_KEY = "refreshToken";

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,

        // Token management methods
        getAccessToken: () => getCookie(ACCESS_TOKEN_KEY),

        getRefreshToken: () => getCookie(REFRESH_TOKEN_KEY),

        setTokens: (accessToken: string, refreshToken: string) => {
          setCookie(ACCESS_TOKEN_KEY, accessToken, 15 / (24 * 60)); // 15 minutes
          setCookie(REFRESH_TOKEN_KEY, refreshToken, 7); // 7 days
        },

        clearTokens: () => {
          deleteCookie(ACCESS_TOKEN_KEY);
          deleteCookie(REFRESH_TOKEN_KEY);
        },

        hasValidTokens: () => {
          const accessToken = get().getAccessToken();
          const refreshToken = get().getRefreshToken();
          return !!(accessToken && refreshToken);
        },

        // User management methods
        setUser: (user) =>
          set({
            user,
            isAuthenticated: !!user,
            error: null,
          }),

        setLoading: (isLoading) => set({ isLoading }),

        setError: (error) => set({ error }),

        clearAuth: () => {
          get().clearTokens();
          set({
            user: null,
            isAuthenticated: false,
            error: null,
            isLoading: false,
          });
        },

        clearError: () => set({ error: null }),
      }),
      {
        name: "auth-storage", // localStorage key
        partialize: (state) => ({
          // Only persist user data, not tokens or UI state
          user: state.user,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    ),
    {
      name: "AuthStore", // DevTools name
    }
  )
);
