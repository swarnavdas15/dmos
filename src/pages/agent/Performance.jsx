// src/pages/agent/Performance.jsx
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";

export default function AgentPerformance() {
  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          My Performance
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          A snapshot of your recent activity and progress
        </p>
      </div>

      {/* ================= ROW 1 : PERFORMANCE METRICS ================= */}
      <div className="col-span-12 grid grid-cols-12 gap-6 px-8">
        <div className="col-span-4">
          <Card title="Leads Contacted">
            <p className="text-3xl font-semibold text-white">38</p>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              Last 7 days
            </p>
          </Card>
        </div>

        <div className="col-span-4">
          <Card title="Avg Response Time">
            <p className="text-3xl font-semibold text-white">
              21 min
            </p>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              Faster than last week
            </p>
          </Card>
        </div>

        <div className="col-span-4">
          <Card title="Follow-ups Completed">
            <p className="text-3xl font-semibold text-white">
              92%
            </p>
            <div className="mt-2">
              <Badge label="Good" variant="neutral" />
            </div>
          </Card>
        </div>
      </div>

      {/* ================= ROW 2 : INSIGHTS ================= */}
      <div className="col-span-12 grid grid-cols-12 gap-6 p-8 mt-6">
        {/* STRENGTHS */}
        <div className="col-span-6">
          <Card title="Strengths" subtitle="What’s working well">
            <ul className="space-y-3 text-sm">
              <li className="text-white">
                You follow up consistently on warm leads
              </li>
              <li className="text-white">
                Your response time is improving steadily
              </li>
              <li className="text-white">
                Website leads convert better in your calls
              </li>
            </ul>
          </Card>
        </div>

        {/* IMPROVEMENT AREAS */}
        <div className="col-span-6">
          <Card title="Improvement Areas" subtitle="Small changes can help">
            <ul className="space-y-3 text-sm">
              <li className="text-white">
                Try calling hot leads earlier in the day
              </li>
              <li className="text-white">
                Reduce gaps between follow-ups
              </li>
              <li className="text-white">
                Use scripts more actively for fee objections
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
