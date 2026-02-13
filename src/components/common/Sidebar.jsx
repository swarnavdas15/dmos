// src/components/layout/Sidebar.jsx
import { adminSidebar, agentSidebar } from "../../config/sidebar.config";
import { useAuthStore } from "../../store/useAuthStore";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const role = useAuthStore((s) => s.role);
  const menu = role === "admin" ? adminSidebar : agentSidebar;

  return (
    <aside className="w-64 h-screen bg-[var(--bg-panel)] border-r border-[var(--border-subtle)] flex flex-col">
      {/* BRAND */}
      <div className="px-6 py-5 border-b border-[var(--border-subtle)]">
        <h2 className="text-white font-bold text-lg tracking-wide">
          PURO<span className="pl-2 text-[var(--red-main)]">TECH.</span>
        </h2>
        <p className="text-xs text-[var(--text-muted)] mt-1">
          Operating Console
        </p>
      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `
              group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition
              ${
                isActive
                  ? "bg-[var(--red-soft)] text-white font-medium border-l-4 border-[var(--red-main)]"
                  : "text-gray-300 hover:text-white hover:bg-[var(--bg-hover)]"
              }
            `
            }
          >
            <span
              className={`
                text-base transition
                ${
                  "group-hover:text-[var(--red-main)]"
                }
              `}
            >
              {item.icon}
            </span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* FOOTER / ROLE */}
      <div className="px-4 py-4 border-t border-[var(--border-subtle)]">
        <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">
          Logged in as
        </div>
        <div className="text-sm text-white font-medium mt-1">
          {role === "admin" ? "Administrator" : "Agent"}
        </div>
      </div>
    </aside>
  );
}
