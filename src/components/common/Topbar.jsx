// src/components/common/Topbar.jsx
import { useLocation } from "react-router-dom";
import { pageTitles } from "../../config/constants";
import { useUIStore } from "../../store/useUIStore";

export default function Topbar() {
  const location = useLocation();
  const setAiPaneVisible = useUIStore((s) => s.setAiPaneVisible);

  // Resolve page title from route
  const title =
    pageTitles[location.pathname] || "Dashboard";

  return (
    <header
      className="h-20 flex items-center justify-between px-6 border-b border-gray-800"
      style={{ background: "var(--bg-main)" }}
    >
      {/* PAGE CONTEXT */}
      <div>
        <h2 className="text-sm font-medium text-white">
          {title}
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          Marketing Operations System
        </p>
      </div>

      {/* RIGHT ACTIONS */}
      <div className="flex items-center gap-4">
        {/* AI BUTTON */}
        <button
          onClick={() => setAiPaneVisible(true)}
          className="
            text-xs px-3 py-2 rounded-md
            border border-red-800/40
            bg-[#1a0f10]
            text-white
            hover:bg-[var(--red-soft)]
            transition
          "
        >
          🧠 AI Insights
        </button>

        {/* DEMO BADGE */}
        <span className="text-xs px-2 py-1 rounded-md bg-[var(--red-soft)] text-white font-medium">
          Demo Mode
        </span>

        {/* USER INDICATOR */}
        <div className="w-8 h-8 rounded-full bg-[var(--bg-panel)] flex items-center justify-center text-sm text-white">
          👤
        </div>
      </div>
    </header>
  );
}
