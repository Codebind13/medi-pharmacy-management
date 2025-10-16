import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, UserRole } from "@shared/schema";

interface AuthState {
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    {
      name: "medi-auth",
    }
  )
);

export function getRoleBadgeColor(role: UserRole): string {
  switch (role) {
    case "manufacturer":
      return "bg-chart-1 text-primary-foreground";
    case "supplier":
      return "bg-chart-2 text-white";
    case "pharmacist":
      return "bg-chart-3 text-white";
    case "patient":
      return "bg-chart-4 text-white";
    default:
      return "bg-muted text-muted-foreground";
  }
}

export function getRoleLabel(role: UserRole): string {
  return role.charAt(0).toUpperCase() + role.slice(1);
}
