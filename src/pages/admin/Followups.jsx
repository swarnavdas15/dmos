import { useEffect, useMemo } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { useLeadStore } from "../../store/useLeadStore";

const getFollowupBucket = (followUpDate) => {
  if (!followUpDate) return "upcoming";
  const now = new Date();
  const due = new Date(followUpDate);
  const nowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dueDate = new Date(due.getFullYear(), due.getMonth(), due.getDate());

  if (dueDate < nowDate) return "overdue";
  if (dueDate.getTime() === nowDate.getTime()) return "today";
  return "upcoming";
};

export default function Followups() {
  const { leads, fetchLeads, isLoading } = useLeadStore();

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const { overdue, today, upcoming } = useMemo(() => {
    const followupLeads = leads.filter(
      (lead) => lead.followUpDate || lead.status === "followup"
    );

    return followupLeads.reduce(
      (acc, lead) => {
        const bucket =
          lead.followupBucket || getFollowupBucket(lead.followUpDate);
        acc[bucket].push(lead);
        return acc;
      },
      { overdue: [], today: [], upcoming: [] }
    );
  }, [leads]);

  const renderRows = (rows, badgeLabel, badgeVariant) => {
    if (rows.length === 0) {
      return (
        <p className="text-xs text-[var(--text-muted)]">
          No follow-ups in this bucket.
        </p>
      );
    }

    return (
      <ul className="space-y-4">
        {rows.map((lead) => (
          <li key={lead.id} className="flex justify-between items-center">
            <div>
              <p className="text-white font-medium">{lead.name || "-"}</p>
              <p className="text-xs text-[var(--text-muted)]">
                {(lead.source || "Unknown")} -{" "}
                {lead.followUpDate
                  ? new Date(lead.followUpDate).toLocaleString()
                  : "Scheduled"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge label={badgeLabel} variant={badgeVariant} />
              <Button size="sm" variant="secondary" onClick={fetchLeads}>
                Refresh
              </Button>
            </div>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <DashboardLayout>
      <div className="mb-6 p-5">
        <h1 className="text-xl font-semibold text-white">Follow-ups</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Read-only visibility from n8n follow-up workflow and sheet sync.
        </p>
      </div>

      {isLoading && (
        <div className="px-5 pb-2 text-xs text-[var(--text-muted)]">
          Syncing follow-ups...
        </div>
      )}

      <div className="grid grid-cols-1 p-4 lg:grid-cols-3 gap-6">
        <Card
          title={`Overdue (${overdue.length})`}
          subtitle="Immediate attention required"
        >
          {renderRows(overdue, "Overdue", "hot")}
        </Card>

        <Card title={`Today (${today.length})`}>
          {renderRows(today, "Today", "warm")}
        </Card>

        <Card title={`Upcoming (${upcoming.length})`}>
          {renderRows(upcoming, "Scheduled", "neutral")}
        </Card>
      </div>
    </DashboardLayout>
  );
}
