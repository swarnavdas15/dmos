// src/config/roles.config.js

export const ROLES = {
  ADMIN: "admin",
  AGENT: "agent",
  OWNER: "owner",
  MANAGER: "manager",
};

export const ROLE_CAPABILITIES = {
  admin: {
    access: [
      "dashboard",
      "leads",
      "followups",
      "agents",
      "reports",
      "campaigns",
      "ads",
      "seo",
      "content",
      "referrals",
      "planner",
      "ownerBrief",
      "settings",
    ],
    canAssignLeads: true,
    canViewAllAgents: true,
    canConfigureSystem: true,
  },

  agent: {
    access: [
      "dashboard",
      "leads",
      "followups",
      "scripts",
      "performance",
    ],
    canAssignLeads: false,
    canViewAllAgents: false,
    canConfigureSystem: false,
  },

  owner: {
    access: [
      "dashboard",
      "reports",
      "ownerBrief",
    ],
    canAssignLeads: false,
    canViewAllAgents: true,
    canConfigureSystem: false,
  },

  manager: {
    access: [
      "dashboard",
      "leads",
      "followups",
      "agents",
      "reports",
    ],
    canAssignLeads: true,
    canViewAllAgents: true,
    canConfigureSystem: false,
  },
};

export const hasAccess = (role, feature) =>
  ROLE_CAPABILITIES[role]?.access.includes(feature);
