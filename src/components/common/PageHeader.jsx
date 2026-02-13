// src/components/common/PageHeader.jsx
export default function PageHeader({
  title,
  description,
  actions,
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      {/* Left: Title + Description */}
      <div>
        <h1 className="text-xl font-semibold text-white">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-[var(--text-muted)] mt-1">
            {description}
          </p>
        )}
      </div>

      {/* Right: Actions */}
      {actions && (
        <div className="flex items-center gap-3">
          {actions}
        </div>
      )}
    </div>
  );
}
