// src/services/ai.service.js
import { useAdminStore } from "../store/useAdminStore";
import { useLeadStore } from "../store/useLeadStore";
import { useAgentStore } from "../store/useAgentStore";

/**
 * DEMO MODE FLAG
 * Later switch to "prod" to enable real AI calls
 */
const AI_MODE = "demo"; // demo | prod

/**
 * Generate AI insights (DEMO)
 * Deterministic + explainable
 */
const generateDemoInsights = () => {
  const admin = useAdminStore.getState();
  const leads = useLeadStore.getState().leads;
  const agents = useAgentStore.getState().agents;

  const insights = [];
  const suggestions = [];

  const health = admin.getSystemHealth();

  if (health.status === "critical") {
    insights.push({
      severity: "high",
      text: "System health is critical due to delays and response times.",
    });
    suggestions.push({
      text: "Review delayed agents and overdue follow-ups.",
      action: "/admin/agents",
    });
  }

  const hotLeads = leads.filter((l) => l.priority === "hot");
  if (hotLeads.length > 0) {
    insights.push({
      severity: "medium",
      text: `${hotLeads.length} hot leads require immediate attention.`,
    });
    suggestions.push({
      text: "Prioritize hot leads first.",
      action: "/admin/leads",
    });
  }

  const delayedAgents = agents.filter(
    (a) => a.status === "delayed"
  );
  if (delayedAgents.length > 0) {
    insights.push({
      severity: "medium",
      text: `${delayedAgents.length} agents are falling behind on follow-ups.`,
    });
    suggestions.push({
      text: "Check agent workload distribution.",
      action: "/admin/agents",
    });
  }

  return { insights, suggestions };
};

/**
 * PUBLIC API
 */
export const AIService = {
  async getInsights() {
    if (AI_MODE === "demo") {
      return generateDemoInsights();
    }

    // 🔮 PRODUCTION PLACEHOLDER
    // Example:
    // return await fetch("/ai/insights").then(r => r.json());

    throw new Error("AI production mode not implemented");
  },
};
