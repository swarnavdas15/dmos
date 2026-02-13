import { create } from "zustand";
import { useAdminStore } from "./useAdminStore";
import { useLeadStore } from "./useLeadStore";
import { useAgentStore } from "./useAgentStore";

/**
 * Severity enum (future-safe for UI + analytics)
 */
const SEVERITY = {
  HIGH: "high",
  MEDIUM: "medium",
  LOW: "low",
};

export const useAIStore = create((set, get) => ({
  // ======================
  // STATE
  // ======================
  insights: [],
  suggestions: [],
  context: null, // admin-dashboard | agent-dashboard | followups | leads
  lastGeneratedAt: null,

  // ======================
  // CONTEXT
  // ======================
  setContext: (ctx) => set({ context: ctx }),

  // ======================
  // AI ENGINE
  // ======================
  generateInsights: () => {
    const { context, lastGeneratedAt } = get();

    // 🔒 throttle (avoid recompute spam)
    const now = Date.now();
    if (lastGeneratedAt && now - lastGeneratedAt < 3000) return;

    const adminStore = useAdminStore.getState();
    const leadStore = useLeadStore.getState();
    const agentStore = useAgentStore.getState();

    let insights = [];
    let suggestions = [];

    // ======================
    // ADMIN DASHBOARD
    // ======================
    if (context === "admin-dashboard") {
      const health = adminStore.getSystemHealth?.();
      const metrics = adminStore.getSystemMetrics?.();

      if (!health || !metrics) {
        set({ lastGeneratedAt: now });
        return;
      }

      if (health.status === "critical") {
        insights.push({
          severity: SEVERITY.HIGH,
          text: "System is under pressure due to response delays",
        });

        suggestions.push({
          text: "Review delayed agents immediately",
          target: "/admin/agents",
        });
      }

      if (metrics.followupsDue > 0) {
        insights.push({
          severity: SEVERITY.MEDIUM,
          text: `${metrics.followupsDue} follow-ups are pending`,
        });

        suggestions.push({
          text: "Prioritize follow-ups today",
          target: "/admin/followups",
        });
      }
    }

    // ======================
    // AGENT DASHBOARD
    // ======================
    if (context === "agent-dashboard") {
      const hotLeads = leadStore.leads?.filter(
        (l) => l.priority === "hot"
      ) || [];

      if (hotLeads.length > 0) {
        insights.push({
          severity: SEVERITY.MEDIUM,
          text: `${hotLeads.length} hot leads need immediate attention`,
        });

        suggestions.push({
          text: "Call hot leads first",
          target: "/agent/leads",
        });
      }

      if (agentStore.responseTimeAvg && agentStore.responseTimeAvg > 30) {
        insights.push({
          severity: SEVERITY.LOW,
          text: "Your response time is slightly higher than usual",
        });
      }
    }

    // ======================
    // FOLLOWUPS
    // ======================
    if (context === "followups") {
      const nowTime = Date.now();

      const overdue = leadStore.leads?.filter(
        (l) =>
          l.status === "followup" &&
          l.followUpDate &&
          new Date(l.followUpDate).getTime() < nowTime
      ) || [];

      if (overdue.length > 0) {
        insights.push({
          severity: SEVERITY.HIGH,
          text: `${overdue.length} follow-ups are overdue`,
        });

        suggestions.push({
          text: "Clear overdue follow-ups now",
          target: "/admin/followups",
        });
      }
    }

    // ======================
    // COMMIT
    // ======================
    set({
      insights,
      suggestions,
      lastGeneratedAt: now,
    });
  },

  // ======================
  // RESET
  // ======================
  clearAI: () =>
    set({
      insights: [],
      suggestions: [],
      lastGeneratedAt: null,
    }),
}));
