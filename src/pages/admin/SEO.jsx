// src/pages/admin/SEO.jsx
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import PhaseOverlay from "../../components/common/PhaseOverlay";

export default function SEO() {
  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          SEO & Organic Growth
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Business-focused SEO guidance using existing tool data
        </p>
      </div>

      {/* ================= GATED CONTENT ================= */}
      <div className="col-span-12 p-8">
        <PhaseOverlay
          title="SEO Guidance & Priorities"
          description="Keyword-to-lead mapping, priority actions, and simple SEO insights will be available in the post-production phase."
        >
          {/* Preview Content */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-4">
              <Card
                title="Organic Leads"
                metric="18%"
                context="Share of total leads"
                footer={<Badge label="Growing" variant="neutral" />}
              />
            </div>

            <div className="col-span-4">
              <Card
                title="High-Intent Pages"
                metric="4"
                context="Pages driving enquiries"
                footer={<Badge label="Optimize First" variant="warm" />}
              />
            </div>

            <div className="col-span-4">
              <Card
                title="SEO Priority"
                metric="Content Updates"
                context="Based on recent trends"
                footer={<Badge label="AI Guided" variant="phase" />}
              />
            </div>
          </div>
        </PhaseOverlay>
      </div>
    </DashboardLayout>
  );
}
