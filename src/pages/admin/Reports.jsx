// src/pages/admin/Reports.jsx
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";

export default function Reports() {
  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Reports
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Key performance insights and system signals
        </p>
      </div>

      {/* ================= ROW 1 : METRICS ================= */}
      <div className="col-span-12 grid grid-cols-12 gap-6 px-8">
        <div className="col-span-4">
          <div className="h-[150px] rounded-xl bg-[var(--bg-panel)] border border-[var(--border-subtle)] p-4">
            <Card title="Lead Conversion">
              <p className="text-3xl font-semibold text-white">21%</p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                Last 7 days average
              </p>
            </Card>
          </div>
        </div>

        <div className="col-span-4">
          <div className="h-[150px] rounded-xl bg-[var(--bg-panel)] border border-[var(--border-subtle)] p-4">
            <Card title="Missed Leads">
              <p className="text-3xl font-semibold text-white">3</p>
              <div className="mt-2">
                <Badge label="Needs Attention" variant="warm" />
              </div>
            </Card>
          </div>
        </div>

        <div className="col-span-4">
          <div className="h-[150px] rounded-xl bg-[var(--bg-panel)] border border-[var(--border-subtle)] p-4">
            <Card title="Response SLA">
              <p className="text-3xl font-semibold text-white">82%</p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                Responses within defined time
              </p>
            </Card>
          </div>
        </div>
      </div>

      {/* ================= ROW 2 : TREND GRAPH ================= */}
      <div className="col-span-12 px-8 mt-6">
        <Card title="Weekly Lead Response Trend" subtitle="Demo visualization">
          <div className="flex items-end gap-4 h-[120px] mt-4">
            {[40, 55, 48, 70, 62, 80, 74].map((value, index) => (
              <div key={index} className="flex flex-col items-center gap-1">
                <div
                  className="w-6 rounded-md bg-[var(--red-main)]/80"
                  style={{ height: `${value}px` }}
                />
                <span className="text-[10px] text-[var(--text-muted)]">
                  D{index + 1}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-[var(--text-muted)] mt-3">
            Visual trend only. Detailed charts available in post-production.
          </p>
        </Card>
      </div>

      {/* ================= ROW 3 : INSIGHTS ================= */}
      <div className="col-span-12 grid grid-cols-12 gap-6 px-8 mt-6">
        <div className="col-span-6">
          <Card title="What’s Working" subtitle="Positive signals">
            <ul className="space-y-3 text-sm">
              <li className="text-white">
                Website leads show highest conversion
              </li>
              <li className="text-white">
                Agents respond faster in morning hours
              </li>
              <li className="text-white">
                Follow-up automation reduced delays
              </li>
            </ul>
          </Card>
        </div>

        <div className="col-span-6">
          <Card title="What Needs Improvement" subtitle="Risk areas">
            <ul className="space-y-3 text-sm">
              <li className="text-white">
                Facebook leads require faster callbacks
              </li>
              <li className="text-white">
                Two agents crossing response SLA
              </li>
              <li className="text-white">
                Some follow-ups pushed beyond schedule
              </li>
            </ul>
          </Card>
        </div>
      </div>

      {/* ================= ROW 4 : PHASE NOTE ================= */}
      <div className="col-span-12 p-8 mt-6">
        <Card variant="outline">
          <p className="text-sm text-[var(--text-muted)] mb-2 max-w-2xl">
            Advanced reports including ad ROI, SEO performance, and
            AI-based diagnostics will be available in post-production.
          </p>
          <Badge label="Post-Production" variant="phase" />
        </Card>
      </div>
    </DashboardLayout>
  );
}
