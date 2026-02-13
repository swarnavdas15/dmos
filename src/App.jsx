import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import {
  publicRoutes,
  adminRoutes,
  agentRoutes,
} from "./config/routes.config";
import { useLeadStore } from "./store/useLeadStore";
import { useAuthStore } from "./store/useAuthStore";

function ProtectedRoute({ role, children }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const currentRole = useAuthStore((s) => s.role);

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (currentRole !== role) return <Navigate to="/login" replace />;

  return children;
}

export default function App() {
  const { fetchLeads } = useLeadStore();

  // Fetch leads from n8n/Google Sheet on app initialization
  // Connects to n8n Lead Intake and Follow-up workflows for real data
  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  return (
    <BrowserRouter>
      <Routes>
        {publicRoutes.map((r) => (
          <Route key={r.path} path={r.path} element={r.element} />
        ))}

        {adminRoutes.map((r) => (
          <Route
            key={r.path}
            path={r.path}
            element={
              <ProtectedRoute role="admin">
                {r.element}
              </ProtectedRoute>
            }
          />
        ))}

        {agentRoutes.map((r) => (
          <Route
            key={r.path}
            path={r.path}
            element={
              <ProtectedRoute role="agent">
                {r.element}
              </ProtectedRoute>
            }
          />
        ))}

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
