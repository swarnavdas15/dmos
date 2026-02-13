// src/layouts/PublicLayout.jsx
export default function PublicLayout({ children }) {
  return (
    <div
      className="min-h-screen w-full"
      style={{ background: "var(--bg-main)" }}
    >
      {children}
    </div>
  );
}
