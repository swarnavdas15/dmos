import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { useLeadStore } from "../../store/useLeadStore";

const badgeVariantFromStatus = (status) => {
  if (status === "reached") return "neutral";
  if (status === "followup") return "warm";
  if (status === "closed") return "cold";
  return "hot";
};

export default function Leads() {
  const {
    leads,
    fetchLeads,
    updateLeadStatus,
    scheduleFollowup,
    closeLead,
    isLoading,
    error,
    lastSyncAt,
  } = useLeadStore();
  const [selectedId, setSelectedId] = useState(null);
  const [isActing, setIsActing] = useState(false);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  useEffect(() => {
    if (leads.length > 0 && (!selectedId || !leads.some((lead) => lead.id === selectedId))) {
      setSelectedId(leads[0].id);
    }
  }, [leads, selectedId]);

  const selected = leads.find((lead) => lead.id === selectedId) || null;

  const runAction = async (action) => {
    if (!selected) return;
    setIsActing(true);
    try {
      await action();
    } finally {
      setIsActing(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="col-span-12 p-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">Leads</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Live lead visibility from n8n/Google Sheet. Actions trigger n8n only.
        </p>
      </div>

      <div className="col-span-12 grid grid-cols-12 gap-6 p-8 pt-2">
        <div className="col-span-4">
          <Card
            title="Lead List"
            subtitle={`Synced rows: ${leads.length}${lastSyncAt ? ` • ${new Date(lastSyncAt).toLocaleTimeString()}` : ""}`}
            actions={
              <Button size="sm" variant="secondary" onClick={fetchLeads}>
                Refresh
              </Button>
            }
          >
            {isLoading && (
              <p className="text-xs text-[var(--text-muted)] mb-3">Syncing from n8n...</p>
            )}
            {error && <p className="text-xs text-red-300 mb-3">{error}</p>}
            <div className="puro-scroll space-y-2 max-h-[430px]  overflow-y-auto pr-1">
              {leads.map((lead) => (
                <div
                  key={lead.id}
                  onClick={() => setSelectedId(lead.id)}
                  className={`cursor-pointer p-3  rounded-md border transition ${
                    selected?.id === lead.id
                      ? "border-[var(--red-main)] bg-[var(--red-soft)]"
                      : "border-transparent bg-[var(--bg-panel)] hover:border-gray-700"
                  }`}
                >
                  <div className="flex justify-between  items-center">
                    <p className="text-white font-medium text-sm">{lead.name || "-"}</p>
                    <Badge
                      label={(lead.status || "new").toUpperCase()}
                      variant={badgeVariantFromStatus(lead.status)}
                    />
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    {(lead.source || "Unknown Source")} • {lead.id}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="col-span-8">
          <Card title="Lead Details" subtitle={selected?.name || "Select a lead"}>
            {!selected ? (
              <p className="text-sm text-[var(--text-muted)]">Select a lead to view details.</p>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div>
                    <p className="text-[var(--text-muted)] text-xs uppercase tracking-wide">Lead ID</p>
                    <p className="text-white font-semibold">{selected.id}</p>
                  </div>
                  <div>
                    <p className="text-[var(--text-muted)] text-xs uppercase tracking-wide">Phone</p>
                    <p className="text-white font-semibold">{selected.phone || "-"}</p>
                  </div>
                  <div>
                    <p className="text-[var(--text-muted)] text-xs uppercase tracking-wide">Status</p>
                    <p className="text-white font-semibold">{selected.status || "-"}</p>
                  </div>
                  <div>
                    <p className="text-[var(--text-muted)] text-xs uppercase tracking-wide">SLA</p>
                    <p className="text-white font-semibold">{selected.slaStatus || "-"}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex gap-3 flex-wrap">
                  <Button
                    size="sm"
                    variant="primary"
                    disabled={isActing}
                    onClick={() =>
                      runAction(
                        () =>
                          // n8n workflow: Agent/Admin action webhook (status update).
                          updateLeadStatus(selected.id, "reached")
                      )
                    }
                  >
                    Mark Reached
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    disabled={isActing}
                    onClick={() =>
                      runAction(
                        () =>
                          // n8n workflow: follow-up scheduler + SLA timers.
                          scheduleFollowup(
                            selected.id,
                            new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
                          )
                      )
                    }
                  >
                    Schedule Follow-up
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={isActing}
                    onClick={() =>
                      runAction(
                        () =>
                          // n8n workflow: close/not-interested state update.
                          closeLead(selected.id, "Not Interested")
                      )
                    }
                  >
                    Not Interested
                  </Button>
                </div>

                <div className="mt-4 text-xs text-[var(--text-muted)]">
                  Frontend does not compute SLA or status transitions.
                </div>
              </>
            )}
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
