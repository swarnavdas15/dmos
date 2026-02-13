// src/services/auth.mock.js
import { ROLES } from "../config/roles.config";

/**
 * Simulated authentication service
 * Replace later with real backend auth
 */
export const authService = {
  async loginAs(role) {
    // Demo realism delay
    await new Promise((r) => setTimeout(r, 400));

    if (!Object.values(ROLES).includes(role)) {
      throw new Error("Invalid role");
    }

    return {
      success: true,
      user: {
        id: `${role}-001`,
        name:
          role === ROLES.ADMIN
            ? "Admin User"
            : role === ROLES.AGENT
            ? "Agent User"
            : "User",
        role,
      },
    };
  },

  async logout() {
    await new Promise((r) => setTimeout(r, 200));
    return { success: true };
  },

  async checkSession() {
    // Demo: always valid
    return {
      authenticated: false,
    };
  },
};
