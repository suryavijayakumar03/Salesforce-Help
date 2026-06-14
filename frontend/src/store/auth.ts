import { create } from "zustand";
import { crmApi, type User } from "../lib/api";

type AuthState = {
  user?: User;
  token?: string;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  hydrate: () => void;
};

export const useAuth = create<AuthState>((set) => ({
  token: localStorage.getItem("crm_token") || undefined,
  user: localStorage.getItem("crm_user") ? JSON.parse(localStorage.getItem("crm_user") || "{}") : undefined,
  login: async (email, password) => {
    const { token, user } = await crmApi.login(email, password);
    localStorage.setItem("crm_token", token);
    localStorage.setItem("crm_user", JSON.stringify(user));
    set({ token, user });
  },
  logout: () => {
    localStorage.removeItem("crm_token");
    localStorage.removeItem("crm_user");
    set({ token: undefined, user: undefined });
  },
  hydrate: () => set({ token: localStorage.getItem("crm_token") || undefined })
}));
