import { useState, useEffect } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/common/EmptyState";
import { useLeadStore } from "../../store/useLeadStore";

const badgeVariantFromStatus = (status) => {
  if (status === "reached") return "neutral";
  if (status === "followup") return "warm";
  if (status === "closed") return "cold";
  return "hot";
};

export default function AgentLeads() {
  const {
    leads,
    updateLeadStatus,
    scheduleFollowup,
    fetchLeads,
    isLoading,
    error,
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

  if (!isLoading && leads.length === 0) {
    return (
      <DashboardLayout>
        <div className="col-span-12 px-8 py-12">
          <EmptyState
            title="No leads assigned"
            description="Live assigned leads will appear here after n8n sync."
          />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="col-span-12 p-8">
        <h1 className="text-2xl font-semibold text-white">My Leads</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Trigger actions via n8n webhook, then view refreshed state.
        </p>
      </div>

      <div className="col-span-12 grid grid-cols-12 gap-6 p-5">
        <div className="col-span-4">
          {isLoading && (
            <p className="text-xs text-[var(--text-muted)] mb-2">Syncing from n8n...</p>
          )}
          {error && <p className="text-xs text-red-300 mb-2">{error}</p>}
          <div className="puro-scroll h-[290px] overflow-y-auto space-y-2 pr-1">
            {leads.map((lead) => (
              <div
                key={lead.id}
                onClick={() => setSelectedId(lead.id)}
                className={`
                  cursor-pointer rounded-lg border px-4 py-3 transition
                  ${
                    selected?.id === lead.id
                      ? "border-l-4 border-[var(--red-main)] bg-[var(--bg-panel)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-gray-700"
                  }
                `}
              >
                <div className="flex justify-between items-center">
                  <p className="text-white font-medium text-sm">{lead.name || "-"}</p>
                  <Badge
                    label={(lead.status || "new").toUpperCase()}
                    variant={badgeVariantFromStatus(lead.status)}
                  />
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-1">{lead.source || "-"}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-8">
          {selected ? (
            <div className="max-h-[420px] rounded-xl bg-[var(--bg-panel)] border border-[var(--border-subtle)] p-6">
              <div className="mb-4">
                <p className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
                  Lead Details
                </p>
                <h2 className="text-lg font-semibold text-white">{selected.name || "-"}</h2>
              </div>

              <div className="grid grid-cols-2 gap-5 text-sm">
                <div>
                  <p className="text-xs uppercase text-[var(--text-muted)]">Source</p>
                  <p className="text-white font-medium">{selected.source || "-"}</p>
                </div>

                <div>
                  <p className="text-xs uppercase text-[var(--text-muted)]">Status</p>
                  <Badge
                    label={(selected.status || "new").toUpperCase()}
                    variant={badgeVariantFromStatus(selected.status)}
                  />
                </div>

                <div>
                  <p className="text-xs uppercase text-[var(--text-muted)]">SLA</p>
                  <p className="text-white">{selected.slaStatus || "-"}</p>
                </div>

                <div>
                  <p className="text-xs uppercase text-[var(--text-muted)]">Follow-up At</p>
                  <p className="text-white">
                    {selected.followUpDate
                      ? new Date(selected.followUpDate).toLocaleString()
                      : "-"}
                  </p>
                </div>
              </div>

              <div className="my-4 border-t border-[var(--border-subtle)]" />

              <div className="flex gap-3">
                <Button
                  size="sm"
                  variant="primary"
                  disabled={isActing}
                  onClick={() =>
                    runAction(
                      () =>
                        // n8n workflow: action webhook for successful contact update.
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
                        // n8n workflow: schedule callback / follow-up queue.
                        scheduleFollowup(
                          selected.id,
                          new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
                        )
                    )
                  }
                >
                  Schedule Follow-up
                </Button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-[var(--bg-panel)] border border-[var(--border-subtle)] p-6">
              <p className="text-sm text-[var(--text-muted)]">Select a lead to view details</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
