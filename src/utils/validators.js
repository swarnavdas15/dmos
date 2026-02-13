// src/utils/validators.js

export const isValidPhone = (phone) =>
  /^[6-9]\d{9}$/.test(phone);

export const isValidName = (name) =>
  typeof name === "string" && name.trim().length >= 2;

export const isValidFollowupTime = (datetime) => {
  if (!datetime) return false;
  return new Date(datetime) > new Date();
};

export const validateLeadForm = ({ name, phone }) => {
  if (!isValidName(name)) {
    return "Enter a valid name";
  }
  if (!isValidPhone(phone)) {
    return "Enter a valid 10-digit mobile number";
  }
  return null;
};
