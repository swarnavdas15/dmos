// src/utils/formatters.js

export const formatDateTime = (isoString) => {
  if (!isoString) return "—";
  const d = new Date(isoString);
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatPhone = (phone) => {
  if (!phone) return "—";
  return phone.replace(/(\d{2})\d{4}(\d{4})/, "$1****$2");
};

export const formatLeadStatus = (status) => {
  const map = {
    new: "New Lead",
    reached: "Contacted",
    followup: "Follow-up Scheduled",
    closed: "Closed",
  };
  return map[status] || status;
};

export const formatPriority = (priority) =>
  priority?.toUpperCase() || "—";
