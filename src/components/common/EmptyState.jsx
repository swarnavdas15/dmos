// src/components/common/EmptyState.jsx
import Button from "../ui/Button";

export default function EmptyState({
  title = "No data available",
  description = "There is nothing to show here yet.",
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-5xl mb-4 text-[var(--red-main)]">∅</div>

      <h3 className="text-lg font-semibold text-white">
        {title}
      </h3>

      <p className="text-sm text-[var(--text-muted)] mt-2 max-w-sm">
        {description}
      </p>

      {actionLabel && onAction && (
        <div className="mt-6">
          <Button size="sm" variant="secondary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
