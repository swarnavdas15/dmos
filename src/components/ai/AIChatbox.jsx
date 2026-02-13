// src/components/ai/AIChatBox.jsx
import PhaseOverlay from "../common/PhaseOverlay";

export default function AIChatBox() {
  return (
    <div className="relative rounded-lg border border-gray-800 overflow-hidden">
      {/* Gated Overlay */}
      <PhaseOverlay
        title="AI Chat Assistant"
        description="Context-aware AI conversations for owners and agents will be available in the post-production phase."
      />

      {/* Preview Content (blurred) */}
      <div
        className="p-4 space-y-3"
        style={{ background: "var(--bg-panel)" }}
      >
        {/* Chat Bubble – AI */}
        <div className="max-w-[85%] bg-[var(--bg-card)] rounded-md p-3 text-sm text-white">
          You have 3 overdue follow-ups today. Would you like help prioritizing them?
        </div>

        {/* Chat Bubble – User */}
        <div className="ml-auto max-w-[85%] bg-[var(--red-soft)] rounded-md p-3 text-sm text-white">
          Show me what to do first
        </div>

        {/* Input (disabled preview) */}
        <input
          disabled
          placeholder="Ask AI anything about your operations…"
          className="w-full mt-2 bg-[var(--bg-card)] text-sm px-3 py-2 rounded-md text-gray-500 cursor-not-allowed"
        />
      </div>
    </div>
  );
}
