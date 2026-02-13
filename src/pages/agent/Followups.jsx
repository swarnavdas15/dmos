import { useEffect, useMemo, useState } from "react";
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

export default function AgentFollowups() {
  const { leads, fetchLeads, updateLeadStatus, isLoading } = useLeadStore();
  const [isActing, setIsActing] = useState(false);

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

  const markDone = async (leadId) => {
    setIsActing(true);
    try {
      // n8n workflow: action webhook for follow-up completion/status update.
      await updateLeadStatus(leadId, "reached");
    } finally {
      setIsActing(false);
    }
  };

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
                {lead.followUpDate
                  ? new Date(lead.followUpDate).toLocaleString()
                  : "Scheduled"}
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Badge label={badgeLabel} variant={badgeVariant} />
              {(badgeLabel === "Overdue" || badgeLabel === "Today") && (
                <Button
                  size="sm"
                  variant="primary"
                  disabled={isActing}
                  onClick={() => markDone(lead.id)}
                >
                  Mark Done
                </Button>
              )}
            </div>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <DashboardLayout>
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          My Follow-ups
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Follow-up visibility from n8n. Mark actions through webhook trigger.
        </p>
      </div>

      {isLoading && (
        <div className="px-8 text-xs text-[var(--text-muted)]">
          Syncing follow-ups...
        </div>
      )}

      <div className="col-span-12 px-8 mt-3">
        <Card title={`Overdue (${overdue.length})`} subtitle="Call immediately">
          {renderRows(overdue, "Overdue", "hot")}
        </Card>
      </div>

      <div className="col-span-12 grid grid-cols-12 gap-6 p-8 mt-6">
        <div className="col-span-6">
          <Card title={`Today (${today.length})`}>
            {renderRows(today, "Today", "warm")}
          </Card>
        </div>

        <div className="col-span-6">
          <Card title={`Upcoming (${upcoming.length})`}>
            {renderRows(upcoming, "Scheduled", "neutral")}
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
