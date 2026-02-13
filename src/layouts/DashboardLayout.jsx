import { useEffect } from "react";
import Sidebar from "../components/common/Sidebar";
import Topbar from "../components/common/Topbar";
import PageTransition from "../components/animations/PageTransition";
import AIPane from "../components/ai/AIPane";
import { useAuthStore } from "../store/useAuthStore";
import { useAIStore } from "../store/useAIStore";
import { useUIStore } from "../store/useUIStore";

export default function DashboardLayout({ children }) {
  const role = useAuthStore((s) => s.role);
  const aiPaneVisible = useUIStore((s) => s.aiPaneVisible);
  const setAiPaneVisible = useUIStore((s) => s.setAiPaneVisible);
  const setContext = useAIStore((s) => s.setContext);
  const generateInsights = useAIStore((s) => s.generateInsights);

  useEffect(() => {
    if (role && setContext && generateInsights) {
      setContext("dashboard");
      generateInsights();
    }
  }, [role, setContext, generateInsights]);

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0b0b] text-white">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0b0b] via-[#111] to-[#0b0b0b] text-white">
      <div className="fixed left-0 top-0 h-screen w-64 z-30">
        <Sidebar />
      </div>

      <div className="ml-64 min-h-screen flex flex-col">
        <div className="border-b border-red-900/40 bg-[#0f0f0f] z-20">
          <Topbar />
        </div>

        <main className="p-6">
          <div className="bg-[#141414] border border-red-900/30 rounded-2xl shadow-[0_0_0_1px_rgba(255,0,0,0.08)]">
            <PageTransition>{children}</PageTransition>
          </div>
        </main>
      </div>

      {aiPaneVisible && (
        <div
          onClick={() => setAiPaneVisible(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[55]"
        />
      )}

      {aiPaneVisible && (
        <div
          className="
          fixed top-0 right-0
          h-screen w-[420px]
          bg-[#111]
          border-l border-red-900/40
          shadow-2xl
          z-[60]
          animate-slideInRight
        "
        >
          <AIPane />
        </div>
      )}
    </div>
  );
}
