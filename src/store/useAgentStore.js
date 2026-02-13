// src/store/useAgentStore.js
import { create } from "zustand";

export const useAgentStore = create((set, get) => ({
  // --- STATE ---
  agents: [
    {
      id: "agent-1",
      name: "Rohit Sharma",
      role: "Senior Agent",
      active: true,
      leadsHandled: 42,
      avgResponseTime: 18, // minutes
      overdueFollowups: 0,
      status: "on-track", // on-track | warning | delayed
    },
    {
      id: "agent-2",
      name: "Ankit Verma",
      role: "Agent",
      active: true,
      leadsHandled: 27,
      avgResponseTime: 46,
      overdueFollowups: 3,
      status: "delayed",
    },
  ],

  // --- DERIVED ---
  getAgentById: (id) =>
    get().agents.find((a) => a.id === id),

  activeAgents: () =>
    get().agents.filter((a) => a.active),

  delayedAgents: () =>
    get().agents.filter((a) => a.status === "delayed"),

  // --- ACTIONS ---
  updateResponseTime: (id, minutes) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === id
          ? {
              ...a,
              avgResponseTime: minutes,
              status:
                minutes > 40 ? "delayed" : "on-track",
            }
          : a
      ),
    })),

  incrementLeadsHandled: (id) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === id
          ? {
              ...a,
              leadsHandled: a.leadsHandled + 1,
            }
          : a
      ),
    })),

  setOverdueFollowups: (id, count) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === id
          ? {
              ...a,
              overdueFollowups: count,
              status:
                count > 0 ? "warning" : "on-track",
            }
          : a
      ),
    })),

  toggleAgentActive: (id) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === id
          ? { ...a, active: !a.active }
          : a
      ),
    })),
}));
