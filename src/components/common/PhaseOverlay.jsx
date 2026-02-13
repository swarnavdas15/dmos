// src/components/common/PhaseOverlay.jsx
export default function PhaseOverlay({
  title = "Available in Post-Production Phase",
  description = "This feature is part of the planned DMOS roadmap and will be unlocked after demo phase.",
  children,
}) {
  return (
    <div className="relative min-h-150 rounded-xl overflow-hidden border border-[var(--border-subtle)]">
      {/* Blurred Preview Layer */}
      <div className="opacity-40 pointer-events-none">
        {children}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 z-10 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6">
        <div className="bg-[var(--bg-panel)] border border-[var(--border-subtle)] rounded-xl p-6 max-w-md text-center shadow-lg">
          {/* Lock Indicator */}
          <div className="mx-auto mb-3 w-10 h-10 flex items-center justify-center rounded-full bg-[var(--red-soft)] text-color text-sm font-semibold">
            LOCKED
          </div>

          <h3 className="text-white font-semibold tracking-tight mb-2">
            {title}
          </h3>

          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            {description}
          </p>

          <div className="mt-4 text-xs text-[var(--text-muted)]">
            Enabled after demo approval
          </div>
        </div>
      </div>
    </div>
  );
}
