// src/components/ui/Badge.jsx
export default function Badge({
  label,
  variant = "neutral", // hot | warm | cold | neutral | phase
}) {
  const variants = {
    hot: "bg-[var(--red-main)] text-white",
    warm: "bg-[var(--red-soft)] text-white",
    cold: "bg-gray-700 text-gray-300",
    neutral: "bg-gray-800 text-gray-300",
    phase: "bg-transparent border border-gray-700 text-[var(--red-main)]",
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${variants[variant]}`}
    >
      {label}
    </span>
  );
}
