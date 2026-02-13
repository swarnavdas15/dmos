// src/components/ui/Skeleton.jsx
export default function Skeleton({
  width = "100%",
  height = "1rem",
  rounded = "md", // sm | md | lg | full
}) {
  const radiusMap = {
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    full: "rounded-full",
  };

  return (
    <div
      className={`animate-pulse ${radiusMap[rounded]}`}
      style={{
        width,
        height,
        background:
          "linear-gradient(90deg, var(--bg-panel), var(--bg-card), var(--bg-panel))",
      }}
    />
  );
}
