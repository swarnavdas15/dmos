// src/pages/auth/Login.jsx
import { useAuthStore } from "../../store/useAuthStore";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import { useEffect } from "react";

export default function Login() {
  const navigate = useNavigate();
  const { loginAsAdmin, loginAsAgent, role } = useAuthStore();

  useEffect(() => {
    if (role === "admin") navigate("/admin");
    if (role === "agent") navigate("/agent");
  }, [role, navigate]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      {/* CONTAINER */}
      <div className="w-full max-w-md rounded-2xl bg-[var(--bg-panel)] border border-[var(--border-subtle)] p-8 shadow-xl">
        
        {/* BRAND */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl  font-bold text-white tracking-wide">
            PURO<span className="pl-2 text-[var(--red-main)]">TECH.</span>
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Digital Marketing Operations System
          </p>
        </div>

        {/* LOGIN ACTIONS */}
        <div className="pl-6 space-y-4 space-x-8">
          <Button
            onClick={loginAsAdmin}
            className="w-full justify-center"
          >
            Continue as Admin
          </Button>

          <Button
            variant="secondary"
            onClick={loginAsAgent}
            className="w-full justify-center"
          >
            Continue as Agent
          </Button>
        </div>

        {/* FOOTER */}
        <div className="mt-8 text-center text-xs text-[var(--text-muted)]">
          Secure access • Demo environment
        </div>
      </div>
    </div>
  );
}
