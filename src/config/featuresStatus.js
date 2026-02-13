// src/config/featureStatus.js

export const FEATURE_STATUS = {
  // CORE (Demo Active)
  leads: "demo",
  followups: "demo",
  agents: "demo",
  campaigns: "demo",
  reports: "demo",
  settings: "demo",

  // PHASE-2
  ads: "post",
  seo: "post",
  content: "post",
  referrals: "post",
  planner: "post",
  ownerBrief: "post",
  aiChat: "post",
};

export const isFeatureLive = (featureKey) =>
  FEATURE_STATUS[featureKey] === "demo";
