// src/pages/admin/Agents.jsx
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

export default function Agents() {
  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Agents
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Track agent engagement and response health
        </p>
      </div>

      {/* ================= AGENTS ROW : 6 / 6 ================= */}
      <div className="col-span-12 grid grid-cols-12 gap-6 p-8">
        {/* AGENT CARD */}
        <div className="col-span-6">
          <Card
            title="Rohit Sharma"
            subtitle="Senior Agent"
            metric="42"
            context="Leads handled this month"
            footer={
              <div className="flex justify-between items-center">
                <span className="text-xs text-[var(--text-muted)]">
                  Avg Response: 18 min
                </span>
                <Badge label="On Track" variant="neutral" />
              </div>
            }
          >
            <div className="pt-3 flex gap-2">
              <Button size="sm" variant="secondary">
                View Activity
              </Button>
              <Button size="sm" variant="ghost">
                Message
              </Button>
            </div>
          </Card>
        </div>

        {/* AGENT CARD */}
        <div className="col-span-6">
          <Card
            title="Ankit Verma"
            subtitle="Agent"
            metric="27"
            context="Leads handled this month"
            footer={
              <div className="flex justify-between items-center">
                <span className="text-xs text-[var(--text-muted)]">
                  Avg Response: 46 min
                </span>
                <Badge label="Delayed" variant="hot" />
              </div>
            }
          >
            <div className="pt-3 flex gap-2">
              <Button size="sm" variant="secondary">
                View Activity
              </Button>
              <Button size="sm" variant="ghost">
                Notify
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
