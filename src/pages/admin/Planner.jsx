// src/pages/admin/Planner.jsx
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import PhaseOverlay from "../../components/common/PhaseOverlay";

export default function Planner() {
  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Academic & Seasonal Planner
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Plan campaigns, content, and outreach ahead of time
        </p>
      </div>

      {/* ================= GATED CONTENT ================= */}
      <div className="col-span-12 p-8">
        <PhaseOverlay
          title="Seasonal Planning & Forecasting"
          description="Academic calendars, festival-based campaigns, and AI-assisted planning timelines will be enabled in the post-production phase."
        >
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-4">
              <Card title="Upcoming Season">
                <p className="text-2xl font-semibold text-white">
                  New Admissions
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Starts in 45 days
                </p>
                <div className="mt-2">
                  <Badge label="Prepare Now" variant="warm" />
                </div>
              </Card>
            </div>

            <div className="col-span-4">
              <Card title="Campaign Readiness">
                <p className="text-2xl font-semibold text-white">62%</p>
                <p className="text-xs text-[var(--text-muted)]">
                  Content & ads coverage
                </p>
                <div className="mt-2">
                  <Badge label="Needs Planning" variant="hot" />
                </div>
              </Card>
            </div>

            <div className="col-span-4">
              <Card title="AI Suggestions">
                <p className="text-2xl font-semibold text-white">
                  Outreach Sequence
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Based on last year trends
                </p>
                <div className="mt-2">
                  <Badge label="AI Guided" variant="phase" />
                </div>
              </Card>
            </div>
          </div>
        </PhaseOverlay>
      </div>
    </DashboardLayout>
  );
}
