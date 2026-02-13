import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { Link } from "react-router-dom";
import { useLeadStore } from "../../store/useLeadStore";

export default function AdminDashboard() {
  const leads = useLeadStore((s) => s.leads);

  const followupsDue = leads.filter((lead) => {
    if (!lead.followUpDate) return false;
    return new Date(lead.followUpDate) <= new Date();
  }).length;

  const slaBreached = leads.filter(
    (lead) => lead.slaStatus === "breached"
  ).length;

  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="col-span-12 p-8">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Admin Dashboard
        </h1>
        <p className="text-sm text-gray-400">
          DMOS runs on n8n + Google Sheet. Frontend is trigger + visibility only.
        </p>
      </div>

      {/* ================= ROW 1 : METRICS ================= */}
      <div className="col-span-12 grid grid-cols-12 gap-6 px-8">
        <div className="col-span-4">
          <div className="h-[160px] rounded-xl bg-[#141414] border border-red-900/20 p-4">
            <Card
              density="dashboard"
              title="New Leads"
              metric={`${leads.length}`}
              context="Live records from n8n sheet sync"
              footer={<Badge label="Lead Intake Live" variant="neutral" />}
            />
          </div>
        </div>

        <div className="col-span-4">
          <div className="h-[160px] rounded-xl bg-[#141414] border border-red-700/30 p-4">
            <Card
              density="dashboard"
              title="Follow-ups Due"
              metric={`${followupsDue}`}
              context="Scheduled by n8n follow-up workflow"
              footer={<Badge label="Read-Only from Source" variant="warm" />}
            />
          </div>
        </div>

        <div className="col-span-4">
          <div className="h-[160px] rounded-xl bg-[#141414] border border-red-800/40 p-4">
            <Card
              density="dashboard"
              title="SLA Breach Signals"
              metric={`${slaBreached}`}
              context="Breach status received from n8n data"
              footer={<Badge label="SLA Controlled in n8n" variant="hot" />}
            />
          </div>
        </div>
      </div>

      {/* ================= ROW 2 ================= */}
      <div className="col-span-12 grid grid-cols-12 gap-6 p-8 mt-6">
        <div className="col-span-4">
          <div className="h-[220px] rounded-xl bg-[#141414] border border-red-900/20 p-4">
            <Card
              title="Active Demo Capabilities"
              subtitle="Connected and working now"
            >
              <ul className="space-y-3 text-sm">
                <li className="flex items-center justify-between">
                  <span className="text-white">Lead Intake</span>
                  <Badge label="Webhook" variant="neutral" />
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-white">Agent Actions</span>
                  <Badge label="Webhook" variant="neutral" />
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-white">SLA + Follow-up Visibility</span>
                  <Badge label="Sheet Sync" variant="neutral" />
                </li>
              </ul>
            </Card>
          </div>
        </div>

        <div className="col-span-8">
          <div className="h-[220px] rounded-xl bg-[#101010] border border-dashed border-red-900/30 p-4">
            <Card
              title="Run Full Workflow Demo"
              subtitle="Lead -> SLA -> Agent Action -> Follow-up -> Visibility"
            >
              <p className="text-sm text-gray-400 mb-4">
                Use these pages to demonstrate working n8n-connected flows.
              </p>
              <div className="flex gap-3">
                <Link to="/admin/leads">
                  <Button size="sm" variant="primary">
                    Open Leads
                  </Button>
                </Link>
                <Link to="/admin/followups">
                  <Button size="sm" variant="secondary">
                    Open Follow-ups
                  </Button>
                </Link>
              </div>
              <div className="mt-4">
                <Badge label="Future modules are approval-gated" variant="phase" />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
