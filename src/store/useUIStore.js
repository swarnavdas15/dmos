// src/store/useUIStore.js
import { create } from "zustand";

export const useUIStore = create((set) => ({
  // ======================
  // STATE
  // ======================
  activeModal: null,       // e.g. "confirm-close-lead"
  modalProps: {},
  loading: false,
  toast: null,             // { type, message }

  aiPaneVisible: false,    // AI pane visibility

  // ======================
  // MODAL CONTROL
  // ======================
  openModal: (name, props = {}) =>
    set({
      activeModal: name,
      modalProps: props,
    }),

  closeModal: () =>
    set({
      activeModal: null,
      modalProps: {},
    }),

  // ======================
  // LOADING
  // ======================
  setLoading: (value) =>
    set({
      loading: value,
    }),

  // ======================
  // TOAST / NOTIFICATION
  // ======================
  showToast: (type, message) =>
    set({
      toast: { type, message },
    }),

  clearToast: () =>
    set({
      toast: null,
    }),

  // ======================
  // AI PANE (FINAL FIX)
  // ======================
  setAiPaneVisible: (visible) =>
    set({
      aiPaneVisible: visible,
    }),
}));
