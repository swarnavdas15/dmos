// src/components/ai/AIInsight.jsx
export default function AIInsight({ severity = "low", text }) {
  const severityMap = {
    high: {
      dot: "bg-[var(--red-main)]",
      text: "text-white",
      badge: "URGENT",
    },
    medium: {
      dot: "bg-yellow-500",
      text: "text-white",
      badge: "ATTENTION",
    },
    low: {
      dot: "bg-gray-500",
      text: "text-[var(--text-muted)]",
      badge: "INFO",
    },
  };

  const cfg = severityMap[severity] || severityMap.low;

  return (
    <div
      className="flex items-start gap-3 p-3 rounded-md border border-gray-800"
      style={{ background: "var(--bg-panel)" }}
    >
      {/* Severity Dot */}
      <span
        className={`mt-1 h-2.5 w-2.5 rounded-full ${cfg.dot}`}
      />

      {/* Text */}
      <div className="flex-1">
        <p className={`text-sm ${cfg.text}`}>
          {text}
        </p>
        <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)]">
          {cfg.badge}
        </span>
      </div>
    </div>
  );
}
