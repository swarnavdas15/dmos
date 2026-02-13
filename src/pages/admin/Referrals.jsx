// src/pages/admin/Referrals.jsx
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import PhaseOverlay from "../../components/common/PhaseOverlay";

export default function Referrals() {
  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Referrals & Retention
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Track, automate, and grow referrals with clarity
        </p>
      </div>

      {/* ================= GATED CONTENT ================= */}
      <div className="col-span-12 p-8">
        <PhaseOverlay
          title="Referral Automation & Tracking"
          description="Automated referral campaigns, incentive tracking, and conversion visibility will be enabled in the post-production phase."
        >
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-4">
              <Card title="Referral Leads">
                <p className="text-2xl font-semibold text-white">14</p>
                <p className="text-xs text-[var(--text-muted)]">
                  Generated last month
                </p>
                <div className="mt-2">
                  <Badge label="High Intent" variant="warm" />
                </div>
              </Card>
            </div>

            <div className="col-span-4">
              <Card title="Top Referrers">
                <p className="text-2xl font-semibold text-white">3</p>
                <p className="text-xs text-[var(--text-muted)]">
                  Consistent contributors
                </p>
                <div className="mt-2">
                  <Badge label="Recognize" variant="neutral" />
                </div>
              </Card>
            </div>

            <div className="col-span-4">
              <Card title="Referral Conversion">
                <p className="text-2xl font-semibold text-white">36%</p>
                <p className="text-xs text-[var(--text-muted)]">
                  Better than ads
                </p>
                <div className="mt-2">
                  <Badge label="AI Tracked" variant="phase" />
                </div>
              </Card>
            </div>
          </div>
        </PhaseOverlay>
      </div>
    </DashboardLayout>
  );
}
