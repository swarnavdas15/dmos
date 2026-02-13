// src/pages/admin/Settings.jsx
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

export default function Settings() {
  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Settings
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Configure system preferences and integrations
        </p>
      </div>

      {/* ================= ROW 1 : CORE SETTINGS ================= */}
      <div className="col-span-12 grid grid-cols-12 gap-6 px-8">
        {/* SYSTEM CONFIG */}
        <div className="col-span-6">
          <Card title="System Configuration" subtitle="Core settings">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-white">Lead Auto-Assignment</span>
                <Badge label="Enabled" variant="neutral" />
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white">Response SLA</span>
                <span className="text-[var(--text-muted)] font-semibold">
                  2 hours
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white">Follow-up Reminders</span>
                <Badge label="Enabled" variant="neutral" />
              </div>

              <div className="pt-3">
                <Button size="sm" variant="secondary">
                  Edit Settings
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* INTEGRATIONS */}
        <div className="col-span-6">
          <Card title="Integrations" subtitle="Connected services">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-white">WhatsApp Business</span>
                <Badge label="Connected" variant="neutral" />
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white">Email Service</span>
                <Badge label="Connected" variant="neutral" />
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white">CRM Integration</span>
                <Badge label="Pending" variant="warm" />
              </div>

              <div className="pt-3">
                <Button size="sm" variant="secondary">
                  Manage Integrations
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* ================= ROW 2 : USER MANAGEMENT ================= */}
      <div className="col-span-12 px-8 mt-6">
        <Card title="User Management" subtitle="Team and permissions">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-3">
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">
                Active Agents
              </div>
              <div className="text-2xl font-bold text-white">5</div>
            </div>

            <div className="col-span-3">
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">
                Admin Users
              </div>
              <div className="text-2xl font-bold text-white">2</div>
            </div>

            <div className="col-span-3">
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">
                Role-Based Access
              </div>
              <Badge label="Enabled" variant="neutral" />
            </div>

            <div className="col-span-3 flex items-end">
              <Button size="sm" variant="secondary">
                Manage Users
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* ================= ROW 3 : NOTIFICATIONS ================= */}
      <div className="col-span-12 p-8 mt-6">
        <Card title="Notifications" subtitle="Alert preferences">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-3">
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">
                Lead Alerts
              </div>
              <Badge label="Enabled" variant="neutral" />
            </div>

            <div className="col-span-3">
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">
                SLA Violations
              </div>
              <Badge label="Enabled" variant="neutral" />
            </div>

            <div className="col-span-3">
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">
                System Updates
              </div>
              <Badge label="Disabled" variant="warm" />
            </div>

            <div className="col-span-3 flex items-end">
              <Button size="sm" variant="secondary">
                Configure Alerts
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
