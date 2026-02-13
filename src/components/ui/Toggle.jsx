// src/components/ui/Toggle.jsx
export default function Toggle({
  checked = false,
  onChange,
  disabled = false,
  label,
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer select-none">
      {/* Switch */}
      <div
        className={`relative w-10 h-5 rounded-full transition ${
          checked
            ? "bg-[var(--red-main)]"
            : "bg-gray-700"
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
        onClick={() => !disabled && onChange(!checked)}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition ${
            checked ? "translate-x-5" : ""
          }`}
        />
      </div>

      {/* Optional Label */}
      {label && (
        <span className="text-sm text-white">
          {label}
        </span>
      )}
    </label>
  );
}
