// src/pages/admin/OwnerBrief.jsx
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import PhaseOverlay from "../../components/common/PhaseOverlay";

export default function OwnerBrief() {
  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Owner Daily Brief
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          A quick summary of what needs your attention today
        </p>
      </div>

      {/* ================= GATED CONTENT ================= */}
      <div className="col-span-12 p-8">
        <PhaseOverlay
          title="AI-Generated Daily Owner Brief"
          description="Concise daily summaries, risks, and next-best actions will be enabled in the post-production phase."
        >
          {/* ===== ROW 1 : SNAPSHOT + SIGNALS ===== */}
          <div className="grid grid-cols-12 gap-6">
            {/* TODAY SNAPSHOT */}
            <div className="col-span-6">
              <Card title="Today’s Snapshot">
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span className="text-white">New leads received</span>
                    <span className="text-white font-medium">18</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-white">Follow-ups overdue</span>
                    <span className="text-white font-medium">3</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-white">Active agents</span>
                    <span className="text-white font-medium">5 / 6</span>
                  </li>
                </ul>
              </Card>
            </div>

            {/* AI ATTENTION SIGNALS */}
            <div className="col-span-6">
              <Card title="AI Attention Signals">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center justify-between">
                    <span className="text-white">
                      One agent response time rising
                    </span>
                    <Badge label="Review" variant="warm" />
                  </li>

                  <li className="flex items-center justify-between">
                    <span className="text-white">
                      Facebook leads converting lower today
                    </span>
                    <Badge label="Watch" variant="neutral" />
                  </li>

                  <li className="flex items-center justify-between">
                    <span className="text-white">
                      Website leads performing well
                    </span>
                    <Badge label="Positive" variant="neutral" />
                  </li>
                </ul>
              </Card>
            </div>
          </div>

          {/* ===== ROW 2 : AI RECOMMENDATION ===== */}
          <div className="mt-6">
            <Card variant="panel">
              <p className="text-sm text-white mb-1">
                AI Recommendation
              </p>
              <p className="text-xs text-[var(--text-muted)] max-w-3xl">
                Focus on clearing overdue follow-ups first.  
                Consider reallocating Facebook ad budget if low conversion
                continues tomorrow.
              </p>
            </Card>
          </div>
        </PhaseOverlay>
      </div>
    </DashboardLayout>
  );
}
