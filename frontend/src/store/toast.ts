import { create } from "zustand";

type Toast = { id: string; title: string; tone?: "success" | "error" | "info" };

export const useToasts = create<{ toasts: Toast[]; push: (toast: Omit<Toast, "id">) => void; dismiss: (id: string) => void }>((set) => ({
  toasts: [],
  push: (toast) => {
    const id = crypto.randomUUID();
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
    window.setTimeout(() => set((state) => ({ toasts: state.toasts.filter((item) => item.id !== id) })), 3500);
  },
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((item) => item.id !== id) }))
}));
