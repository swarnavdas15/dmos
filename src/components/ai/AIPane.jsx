// src/components/ai/AIPane.jsx
import AIInsight from "./AIInsight";
import AISuggestion from "./AISuggestion";
import { useUIStore } from "../../store/useUIStore";

export default function AIPane() {
  const { setAIPaneVisible } = useUIStore();

  return (
    <div
      className="puro-scroll w-96 max-h-[80vh]  overflow-y-auto backdrop-blur-md bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-lg shadow-[var(--glass-shadow)]"
    >
      {/* Header */}
      <div className="p-8 border-b border-[var(--border-subtle)] flex items-center justify-between">
        <div>
          <h3 className="text-white font-semibold text-lg">
            AI Assistant
          </h3>
          <p className="text-sm text-[var(--text-muted)]">
            Contextual system intelligence
          </p>
        </div>
        <button
          onClick={() => setAIPaneVisible(false)}
          className="text-[var(--text-muted)] hover:text-white text-2xl"
        >
          ×
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Insights */}
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wide text-[var(--text-muted)] mb-3">
            System Insights
          </p>

          <div className="space-y-3">
            <AIInsight
              severity="high"
              text="2 follow-ups are overdue today"
            />
            <AIInsight
              severity="medium"
              text="1 hot lead has not been contacted"
            />
          </div>
        </div>

        {/* Suggestions */}
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wide text-[var(--text-muted)] mb-3">
            Suggested Actions
          </p>

          <div className="space-y-2">
            <AISuggestion text="Call overdue leads first" />
            <AISuggestion text="Review agent response delays" />
          </div>
        </div>

        {/* Phase-2 Chat Box */}
        <div className="mt-auto">
          <div className="relative">
            <input
              disabled
              placeholder="Ask AI (Post-Production)"
              className="w-full bg-[var(--bg-panel)] text-sm px-3 py-2 rounded-md text-gray-500 cursor-not-allowed"
            />
            <span className="absolute right-3 top-2 text-xs text-[var(--red-main)]">
              SOON
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
