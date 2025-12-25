import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthResponse } from "../types/api";

interface AuthState {
  token: string | null;
  profile: "CLIENT" | "AGENT_GUICHET" | null;
  fullName: string;
  email: string;
  expiresAt?: string;
  login: (payload: AuthResponse) => void;
  logout: () => void;
  refreshTokenAction: () => void;
}

const defaultState = {
  token: null,
  profile: null,
  fullName: "",
  email: "",
  expiresAt: undefined
};

const THIRTY_MINUTES_MS = 30 * 60 * 1000;

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      ...defaultState,
      login: (payload: AuthResponse) => {
        const now = Date.now();
        const forcedExpiry = now + THIRTY_MINUTES_MS;
        const serverExpiryMs = payload.expiresAt ? Date.parse(payload.expiresAt) : NaN;
        const selectedExpiry = Number.isFinite(serverExpiryMs)
          ? Math.min(serverExpiryMs, forcedExpiry)
          : forcedExpiry;
        set({
          token: payload.token,
          profile: payload.profile as AuthState["profile"],
          fullName: payload.fullName,
          email: payload.email,
          expiresAt: new Date(selectedExpiry).toISOString()
        });
      },
      logout: () => set(defaultState),
      refreshTokenAction: () => {
        set(() => ({
          expiresAt: new Date(Date.now() + THIRTY_MINUTES_MS).toISOString()
        }));
      }
    }),
    { name: "ebank-auth" }
  )
);
