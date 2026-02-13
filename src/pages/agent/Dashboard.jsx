// src/pages/agent/Dashboard.jsx
import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { useLeadStore } from "../../store/useLeadStore";

export default function AgentDashboard() {
  const leads = useLeadStore((s) => s.leads);

  const dueFollowups = leads.filter((lead) => {
    if (!lead.followUpDate) return false;
    return new Date(lead.followUpDate) <= new Date();
  }).length;

  const overdue = leads.filter(
    (lead) => lead.slaStatus === "breached"
  ).length;

  return (
    <DashboardLayout>
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Agent Dashboard
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Act on leads through n8n webhooks. SLA and status are backend-owned.
        </p>
      </div>

      <div className="col-span-12 grid grid-cols-12 gap-6 px-8">
        <div className="col-span-4">
          <Card title="Calls to Make">
            <p className="text-3xl font-semibold text-white">{leads.length}</p>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              Live assigned lead records
            </p>
          </Card>
        </div>

        <div className="col-span-4">
          <Card title="Follow-ups Due">
            <p className="text-3xl font-semibold text-white">{dueFollowups}</p>
            <div className="mt-2">
              <Badge label="n8n Queue" variant="warm" />
            </div>
          </Card>
        </div>

        <div className="col-span-4">
          <Card title="SLA Breach">
            <p className="text-3xl font-semibold text-white">{overdue}</p>
            <div className="mt-2">
              <Badge label="Immediate" variant="hot" />
            </div>
          </Card>
        </div>
      </div>

      <div className="col-span-12 grid grid-cols-12 gap-6 p-8 mt-6">
        <div className="col-span-8">
          <Card title="Active DMOS Capabilities" subtitle="Working demo flow">
            <ul className="space-y-3 text-sm text-white">
              <li>Lead visibility from Google Sheet via n8n sync</li>
              <li>Agent action triggers through n8n action webhook</li>
              <li>Follow-up and SLA status shown from backend state</li>
            </ul>
            <div className="mt-5 flex gap-3">
              <Link to="/agent/leads">
                <Button size="sm" variant="primary">
                  Open My Leads
                </Button>
              </Link>
              <Link to="/agent/followups">
                <Button size="sm" variant="secondary">
                  Open Follow-ups
                </Button>
              </Link>
            </div>
          </Card>
        </div>

        <div className="col-span-4">
          <Card title="Workflow Note" subtitle="n8n-owned logic" variant="panel">
            <p className="text-sm text-white mb-2">
              Frontend triggers and displays only. Status/SLA logic is not computed here.
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              Use leads and follow-up pages for action + visibility demo.
            </p>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
