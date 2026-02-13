// src/utils/helpers.js

export const generateLeadId = () =>
  `LD-${Math.floor(1000 + Math.random() * 9000)}`;

export const sleep = (ms = 500) =>
  new Promise((res) => setTimeout(res, ms));

export const getBadgeVariantFromStatus = (status) => {
  switch (status) {
    case "hot":
    case "overdue":
      return "hot";
    case "warm":
      return "warm";
    case "new":
      return "neutral";
    default:
      return "neutral";
  }
};

export const capitalize = (str = "") =>
  str.charAt(0).toUpperCase() + str.slice(1);
