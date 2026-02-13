// src/store/useLeadStore.js
import { create } from "zustand";

const normalizeLeadRow = (row = {}) => ({
  id: row.leadId || row.Lead_ID || row.id || "",
  name: row.name || row.Name || "",
  phone: row.phone || row.Phone || "",
  source: row.source || row.Source || "",
  status: String(row.Status || row.status || "new").trim().toLowerCase(),
  slaStatus: row.slaStatus || row.SLA_Status || "",
  assignedAgent: row.assignedAgent || row.Assigned_Agent || "",
  followUpDate:
    row.followUpDate || row.Follow_Up_Date || row.followUpAt || "",
  waSent: row.waSent || row.WA_Sent || "",
  aiGuidance: row.aiGuidance || row.AI_Guidance || "",
  timestamp: row.timestamp || row.Timestamp || "",
});

const normalizeLeadRows = (rows) =>
  Array.isArray(rows) ? rows.map((row) => normalizeLeadRow(row)) : [];

export const useLeadStore = create((set, get) => ({
  // --- STATE ---
  leads: [],
  isLoading: false,
  error: null,
  lastSyncAt: null,

  selectedLeadId: null,

  // --- DERIVED ---
  getLeadById: (id) =>
    get().leads.find((l) => l.id === id),

  // --- ACTIONS ---
  selectLead: (id) =>
    set({ selectedLeadId: id }),

  addLead: (lead) =>
    set((state) => ({
      leads: [
        ...state.leads,
        normalizeLeadRow(lead),
      ],
    })),

  // --- ASYNC ACTIONS ---
  fetchLeads: async () => {
    set({ isLoading: true, error: null });
    try {
      const { fetchLeadsFromN8n } = await import("../services/n8n");
      const fetchedLeads = await fetchLeadsFromN8n();
      set({
        leads: normalizeLeadRows(fetchedLeads),
        isLoading: false,
        error: null,
        lastSyncAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Failed to fetch leads:", error);
      set({
        isLoading: false,
        error: "Unable to sync live leads from n8n.",
      });
    }
  },

  updateLeadStatus: async (id, newStatus) => {
    try {
      const { updateLeadStatusInN8n } = await import("../services/n8n");
      await updateLeadStatusInN8n(id, newStatus);
      // n8n/Google Sheet remains source-of-truth; refresh after action webhook.
      await get().fetchLeads();
    } catch (error) {
      console.error("Failed to update lead status:", error);
      set({ error: "Lead action failed. Please retry." });
    }
  },

  markReached: async (id) => {
    await get().updateLeadStatus(id, "reached");
  },

  scheduleFollowup: async (id, datetime) => {
    try {
      const { scheduleFollowupInN8n } = await import("../services/n8n");
      await scheduleFollowupInN8n(id, datetime);
      // n8n workflow decides due state and reminders.
      await get().fetchLeads();
    } catch (error) {
      console.error("Failed to schedule follow-up:", error);
      set({ error: "Follow-up action failed. Please retry." });
    }
  },

  closeLead: async (id, reason = "Closed") => {
    try {
      const { closeLeadInN8n } = await import("../services/n8n");
      await closeLeadInN8n(id, reason);
      await get().fetchLeads();
    } catch (error) {
      console.error("Failed to close lead:", error);
      set({ error: "Close lead action failed. Please retry." });
    }
  },
}));
