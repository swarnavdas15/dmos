// src/components/ui/Button.jsx
export default function Button({
  children,
  variant = "primary", // primary | secondary | ghost | danger
  size = "md",         // sm | md | lg
  disabled = false,
  onClick,
  type = "button",
}) {
  const base =
    "inline-flex items-center justify-center rounded-md font-medium transition focus:outline-none";

  const variants = {
    primary:
      "bg-[var(--red-main)] text-white hover:opacity-90",
    secondary:
      "bg-[var(--bg-panel)] text-white border border-gray-700 hover:border-gray-500",
    ghost:
      "bg-transparent text-[var(--red-main)] hover:bg-[var(--red-soft)]",
    danger:
      "bg-red-700 text-white hover:bg-red-600",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${base}
        ${variants[variant]}
        ${sizes[size]}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
      `}
    >
      {children}
    </button>
  );
}
