// src/components/ui/Card.jsx
export default function Card({
  children,
  title,
  subtitle,
  metric,
  context,
  footer,
  actions,
  variant = "default", // default | panel | outline
  density = "default", // default | dashboard
}) {
  const variants = {
    default:
      "backdrop-blur-md bg-[var(--glass-bg)] border border-[var(--glass-border)] shadow-[var(--glass-shadow)]",
    panel:
      "backdrop-blur-md bg-[var(--glass-bg)] border border-[var(--glass-border)] shadow-[var(--glass-shadow)]",
    outline: "bg-transparent border border-gray-800",
  };

  const isDashboard = density === "dashboard";

  return (
    <div
      className={`
        rounded-lg p-4 h-full
        ${variants[variant]}
        ${isDashboard ? "flex flex-col justify-between" : ""}
      `}
    >
      {/* ===== HEADER ===== */}
      {(title || actions) && (
        <div className={`flex items-start justify-between ${isDashboard ? "" : "mb-3"}`}>
          <div>
            {title && (
              <h3 className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wide">
                {title}
              </h3>
            )}
            {subtitle && !isDashboard && (
              <p className="text-xs text-[var(--text-muted)] mt-1">
                {subtitle}
              </p>
            )}
          </div>

          {actions && (
            <div className="flex items-center gap-2">
              {actions}
            </div>
          )}
        </div>
      )}

      {/* ===== METRIC BLOCK ===== */}
      {(metric || context) && (
        <div className={isDashboard ? "mt-1" : ""}>
          {metric && (
            <p className="text-4xl font-bold text-white leading-tight">
              {metric}
            </p>
          )}

          {context && (
            <p className="text-sm text-[var(--text-muted)] mt-1">
              {context}
            </p>
          )}
        </div>
      )}

      {/* ===== BODY ===== */}
      {children && (
        <div className={isDashboard ? "mt-3 text-sm text-[var(--text-muted)]" : "mb-3"}>
          {children}
        </div>
      )}

      {/* ===== FOOTER ===== */}
      {footer && (
        <div
          className={
            isDashboard
              ? "mt-3"
              : "pt-2 border-t border-[var(--border-subtle)]"
          }
        >
          {footer}
        </div>
      )}
    </div>
  );
}
