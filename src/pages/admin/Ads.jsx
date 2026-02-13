// src/pages/admin/Ads.jsx
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import PhaseOverlay from "../../components/common/PhaseOverlay";

export default function Ads() {
  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Advertising Performance
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Platform-wise ad insights and conversion intelligence
        </p>
      </div>

      {/* ================= GATED CONTENT ================= */}
      <div className="col-span-12 p-8">
        <PhaseOverlay
          title="Advanced Advertising Intelligence"
          description="Ad spend vs leads vs conversions, weak-ad diagnosis, and AI-driven improvement suggestions will be enabled in the post-production phase."
        >
          {/* Preview Content (blurred underneath) */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-4">
              <Card
                title="Google Ads"
                metric="₹42,000"
                context="Spend • Last 30 days"
                footer={<Badge label="Stable" variant="neutral" />}
              />
            </div>

            <div className="col-span-4">
              <Card
                title="Facebook Ads"
                metric="₹28,500"
                context="Spend • Last 30 days"
                footer={<Badge label="Needs Review" variant="warm" />}
              />
            </div>

            <div className="col-span-4">
              <Card
                title="Conversion Quality"
                metric="Moderate"
                context="Based on lead behaviour"
                footer={<Badge label="AI Diagnosed" variant="phase" />}
              />
            </div>
          </div>
        </PhaseOverlay>
      </div>
    </DashboardLayout>
  );
}
