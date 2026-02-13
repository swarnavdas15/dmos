// src/services/n8n.js
import { api } from "./api";
import { useLeadStore } from "../store/useLeadStore";

const BASE_URL =
  import.meta.env.VITE_N8N_BASE_URL || "http://localhost:5678";

const ENDPOINTS = {
  // n8n workflow: Lead Intake (creates lead ID, timestamp, SLA start, Google Sheet write)
  leadIntake:
    import.meta.env.VITE_N8N_LEAD_INTAKE_URL ||
    `${BASE_URL}/webhook-test/dmos-lead`,
  // n8n workflow: Lead/Agent Action (status updates, follow-up, WhatsApp sent, etc.)
  leadAction:
    import.meta.env.VITE_N8N_ACTION_URL ||
    `${BASE_URL}/webhook/update-lead-status`,
  // n8n workflow: System state read (Google Sheet -> frontend)
  fetchLeads:
    import.meta.env.VITE_N8N_FETCH_LEADS_URL ||
    `${BASE_URL}/webhook/fetch-leads`,
};

const ACTION_TYPES = Object.freeze({
  STATUS_UPDATE: "status_update",
  SCHEDULE_FOLLOWUP: "schedule_followup",
  CLOSE_LEAD: "close_lead",
});

/**
 * Send lead data to n8n
 * n8n will:
 * 1. Generate unique Lead ID
 * 2. Store in Google Sheet
 * 3. Return Lead ID + meta
 */
export const sendLeadToN8n = async (leadPayload) => {
  const response = await api.post(
    ENDPOINTS.leadIntake,
    leadPayload
  );

  if (!response.success) {
    throw new Error(response.error || "Failed to send lead to n8n");
  }

  /**
   * Demo fallback:
   * If n8n not running, still simulate Lead ID
   */
  const leadId =
    response.data?.leadId ||
    `LD-${Math.floor(Math.random() * 9000) + 1000}`;

  return {
    id: leadId,
    ...leadPayload,
  };
};

/**
 * Sync lead from n8n into Zustand store
 * This is what makes demo feel REAL
 */
export const syncLeadToStore = async (formData) => {
  const { addLead, fetchLeads } = useLeadStore.getState();

  const lead = await sendLeadToN8n({
    name: formData.name,
    phone: formData.phone,
    source: formData.source || "Website",
    createdAt: new Date().toISOString(),
  });

  addLead(lead);
  // n8n is source-of-truth; refresh from sheet-backed read webhook.
  await fetchLeads();

  return lead;
};

/**
 * Fetch leads from Google Sheet via n8n
 * n8n will query the sheet and return current leads
 */
export const fetchLeadsFromN8n = async () => {
  const response = await api.get(ENDPOINTS.fetchLeads);

  if (!response.success) {
    throw new Error(response.error || "Failed to fetch leads from n8n");
  }

  if (Array.isArray(response.data)) return response.data;

  return response.data?.leads || [];
};

/**
 * Update lead status in Google Sheet via n8n
 * n8n will update the sheet when agent marks contacted
 */
export const updateLeadStatusInN8n = async (leadId, status) => {
  const response = await api.post(ENDPOINTS.leadAction, {
    leadId,
    actionType: ACTION_TYPES.STATUS_UPDATE,
    status, // n8n owns final status transition logic
    actionAt: new Date().toISOString(),
  });

  if (!response.success) {
    throw new Error(response.error || "Failed to update lead status in n8n");
  }

  return response.data;
};

export const scheduleFollowupInN8n = async (leadId, followUpAt) => {
  if (!followUpAt) {
    throw new Error("followUpAt is required for schedule_followup");
  }

  const response = await api.post(ENDPOINTS.leadAction, {
    leadId,
    actionType: ACTION_TYPES.SCHEDULE_FOLLOWUP,
    followUpAt,
  });

  if (!response.success) {
    throw new Error(response.error || "Failed to schedule follow-up in n8n");
  }

  return response.data;
};

export const closeLeadInN8n = async (leadId, reason) => {
  const payload = {
    leadId,
    actionType: ACTION_TYPES.CLOSE_LEAD,
  };

  if (reason) payload.reason = reason;

  const response = await api.post(ENDPOINTS.leadAction, payload);

  if (!response.success) {
    throw new Error(response.error || "Failed to close lead in n8n");
  }

  return response.data;
};
