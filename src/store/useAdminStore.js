// src/store/useAdminStore.js
import { create } from "zustand";
import { useLeadStore } from "./useLeadStore";
import { useAgentStore } from "./useAgentStore";

export const useAdminStore = create((set, get) => ({
  // --- STATE ---
  lastRefreshedAt: new Date().toISOString(),

  // --- DERIVED METRICS ---
  getSystemMetrics: () => {
    const { leads } = useLeadStore.getState();
    const { agents } = useAgentStore.getState();

    const totalLeads = leads.length;
    const newLeads = leads.filter((l) => l.status === "new").length;
    const followupsDue = leads.filter((l) => l.status === "followup").length;
    const closedLeads = leads.filter((l) => l.status === "closed").length;

    const activeAgents = agents.filter((a) => a.active).length;
    const delayedAgents = agents.filter((a) => a.status === "delayed").length;

    return {
      totalLeads,
      newLeads,
      followupsDue,
      closedLeads,
      activeAgents,
      delayedAgents,
    };
  },

  // --- SYSTEM HEALTH ---
  getSystemHealth: () => {
    const { agents } = useAgentStore.getState();
    const { leads } = useLeadStore.getState();

    const overdueFollowups = leads.filter(
      (l) => l.status === "followup" && l.followUpDate
    ).length;

    const avgResponseTime =
      agents.reduce((sum, a) => sum + a.avgResponseTime, 0) /
      (agents.length || 1);

    let health = "stable";
    if (overdueFollowups > 3 || avgResponseTime > 40) {
      health = "warning";
    }
    if (overdueFollowups > 6 || avgResponseTime > 60) {
      health = "critical";
    }

    return {
      overdueFollowups,
      avgResponseTime: Math.round(avgResponseTime),
      status: health, // stable | warning | critical
    };
  },

  // --- OWNER BRIEF ---
  getOwnerBrief: () => {
    const metrics = get().getSystemMetrics();
    const health = get().getSystemHealth();

    return {
      summary: [
        `New leads today: ${metrics.newLeads}`,
        `Follow-ups due: ${metrics.followupsDue}`,
        `Active agents: ${metrics.activeAgents}`,
      ],
      risks:
        health.status !== "stable"
          ? [
              health.status === "critical"
                ? "System under pressure due to delays"
                : "Some follow-ups and response times need attention",
            ]
          : [],
      recommendation:
        health.status === "critical"
          ? "Prioritize clearing overdue follow-ups and review agent workload."
          : "System is operating within normal parameters.",
    };
  },

  // --- ACTIONS ---
  refreshSystem: () =>
    set({ lastRefreshedAt: new Date().toISOString() }),
}));
