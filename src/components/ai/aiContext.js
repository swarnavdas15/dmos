// src/components/ai/aiContext.js
import { createContext, useContext } from "react";

export const AIContext = createContext({
  page: null,
  setPage: () => {},
});

export const useAIContext = () => useContext(AIContext);
