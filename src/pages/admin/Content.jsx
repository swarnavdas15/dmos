// src/pages/admin/Content.jsx
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import PhaseOverlay from "../../components/common/PhaseOverlay";

export default function Content() {
  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Content & Brand Visibility
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Guided content ideas, Canva drafts, and publishing support
        </p>
      </div>

      {/* ================= GATED CONTENT ================= */}
      <div className="col-span-12 p-8">
        <PhaseOverlay
          title="Content Planning & Publishing"
          description="Trend-based content ideas, Canva draft generation, and one-click publishing will be enabled in the post-production phase."
        >
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-4">
              <Card
                title="Weekly Content Ideas"
                metric="6"
                context="Based on industry trends"
                footer={<Badge label="AI Curated" variant="phase" />}
              />
            </div>

            <div className="col-span-4">
              <Card
                title="Canva Drafts"
                metric="3"
                context="Ready-to-edit designs"
                footer={<Badge label="Preview" variant="neutral" />}
              />
            </div>

            <div className="col-span-4">
              <Card
                title="Publishing Status"
                metric="Scheduled"
                context="Instagram & Facebook"
                footer={<Badge label="Post-Production" variant="phase" />}
              />
            </div>
          </div>
        </PhaseOverlay>
      </div>
    </DashboardLayout>
  );
}
