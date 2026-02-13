// src/components/ai/AISuggestion.jsx
export default function AISuggestion({ text, onClick }) {
  return (
    <div
      className="flex items-center justify-between gap-3 p-3 rounded-md border border-gray-800"
      style={{ background: "var(--bg-panel)" }}
    >
      {/* Suggestion Text */}
      <p className="text-sm text-white">
        {text}
      </p>

      {/* Navigate / Hint Button */}
      <button
        onClick={onClick}
        className="text-xs px-3 py-1 rounded-md border border-gray-700 text-[var(--red-main)] hover:bg-[var(--red-soft)] transition"
      >
        View
      </button>
    </div>
  );
}
