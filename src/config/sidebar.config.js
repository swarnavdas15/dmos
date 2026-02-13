// src/config/sidebar.config.js

export const adminSidebar = [
  {
    label: "Dashboard",
    path: "/admin",
    icon: "▦",
  },
  {
    label: "Leads",
    path: "/admin/leads",
    icon: "☎",
  },
  {
    label: "Follow-ups",
    path: "/admin/followups",
    icon: "⏱",
  },
  {
    label: "Agents",
    path: "/admin/agents",
    icon: "👥",
  },
  {
    label: "Reports",
    path: "/admin/reports",
    icon: "📊",
  },
  {
    label: "Campaigns",
    path: "/admin/campaigns",
    icon: "📣",
  },

  // Phase-2 (visible, gated)
  {
    label: "Ads",
    path: "/admin/ads",
    icon: "💰",
    phase: "post",
  },
  {
    label: "SEO",
    path: "/admin/seo",
    icon: "🔍",
    phase: "post",
  },
  {
    label: "Content",
    path: "/admin/content",
    icon: "✏",
    phase: "post",
  },
  {
    label: "Planner",
    path: "/admin/planner",
    icon: "🗓",
    phase: "post",
  },
  {
    label: "Settings",
    path: "/admin/settings",
    icon: "⚙",
  },
];

export const agentSidebar = [
  {
    label: "Dashboard",
    path: "/agent",
    icon: "▦",
  },
  {
    label: "My Leads",
    path: "/agent/leads",
    icon: "☎",
  },
  {
    label: "Follow-ups",
    path: "/agent/followups",
    icon: "⏱",
  },
  {
    label: "Scripts",
    path: "/agent/scripts",
    icon: "📝",
  },
  {
    label: "Performance",
    path: "/agent/performance",
    icon: "📈",
  },
  
];
