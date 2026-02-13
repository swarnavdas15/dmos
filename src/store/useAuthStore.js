// src/store/useAuthStore.js
import { create } from "zustand";
import { ROLES } from "../config/roles.config";

export const useAuthStore = create((set) => ({
  // --- STATE ---
  isAuthenticated: false,
  role: null,          // admin | agent | owner | manager
  user: null,          // basic demo user object

  // --- ACTIONS ---
  loginAsAdmin: () =>
    set({
      isAuthenticated: true,
      role: ROLES.ADMIN,
      user: {
        name: "Admin User",
        role: ROLES.ADMIN,
      },
    }),

  loginAsAgent: () =>
    set({
      isAuthenticated: true,
      role: ROLES.AGENT,
      user: {
        name: "Agent User",
        role: ROLES.AGENT,
      },
    }),

  logout: () =>
    set({
      isAuthenticated: false,
      role: null,
      user: null,
    }),
}));
