// src/components/ui/Modal.jsx
export default function Modal({
  open,
  title,
  description,
  children,
  onClose,
  actions,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div
        className="relative z-10 w-full max-w-md rounded-lg border border-gray-800 p-6"
        style={{ background: "var(--bg-card)" }}
      >
        {/* Header */}
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white">
            {title}
          </h3>
          {description && (
            <p className="text-sm text-[var(--text-muted)] mt-1">
              {description}
            </p>
          )}
        </div>

        {/* Body */}
        <div className="text-sm text-white mb-6">
          {children}
        </div>

        {/* Actions */}
        {actions && (
          <div className="flex justify-end gap-3">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
