// src/pages/admin/Campaigns.jsx
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

export default function Campaigns() {
  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Campaigns
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Batch-based outreach with safety controls
        </p>
      </div>

      {/* ================= ACTIVE CAMPAIGNS : 5 / 7 ================= */}
      <div className="col-span-12 grid grid-cols-12 gap-6 px-8">
        {/* CAMPAIGN CARD */}
        <div className="col-span-5">
          <Card
            title="Admission Inquiry Outreach"
            subtitle="WhatsApp • Batch Sending"
            metric="120"
            context="Messages sent out of 200"
            footer={
              <div className="flex justify-between items-center">
                <Badge label="Safe" variant="neutral" />
                <Badge label="Running" variant="warm" />
              </div>
            }
          >
            <div className="pt-3">
              <Button size="sm" variant="secondary">
                View Details
              </Button>
            </div>
          </Card>
        </div>

        {/* CAMPAIGN CARD */}
        <div className="col-span-7">
          <Card
            title="Re-engagement Campaign"
            subtitle="Email • Limited Batch"
            metric="45"
            context="Messages sent out of 100"
            footer={
              <div className="flex justify-between items-center">
                <Badge label="Warning" variant="warm" />
                <Badge label="Paused" variant="hot" />
              </div>
            }
          >
            <div className="pt-3 flex gap-2">
              <Button size="sm" variant="secondary">
                Review
              </Button>
              <Button size="sm" variant="ghost">
                Resume
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* ================= SAFETY NOTICE ================= */}
      <div className="col-span-12 p-8 mt-6">
        <Card variant="panel">
          <p className="text-sm text-white mb-1">
            Outreach Safety Controls
          </p>
          <p className="text-xs text-[var(--text-muted)] max-w-3xl">
            DMOS enforces batch limits, time gaps, and sender health monitoring
            to prevent spam risks and ensure compliance.
          </p>
        </Card>
      </div>
    </DashboardLayout>
  );
}
