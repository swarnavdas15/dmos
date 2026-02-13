// src/pages/agent/Scripts.jsx
import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

const scripts = [
  {
    title: "Fees Concern",
    objection: "Fees thodi zyada lag rahi hai",
    response:
      "Main samajh sakta hoon. Fees ke sath jo facilities, faculty support aur results milte hain, unka long-term value compare karein to ye investment zyada effective hoti hai.",
    priority: "hot",
  },
  {
    title: "Need Time",
    objection: "Mujhe thoda sochna padega",
    response:
      "Bilkul, aap time lijiye. Main bas ye confirm karna chahta hoon ki kaunse points par aap clear hona chahenge taaki main aapko sahi information share kar sakun.",
    priority: "warm",
  },
];

export default function AgentScripts() {
  const copyScript = async (script) => {
    const text = `Objection: ${script.objection}\nResponse: ${script.response}`;
    try {
      await navigator.clipboard.writeText(text);
      alert("Script copied to clipboard.");
    } catch {
      alert("Unable to copy script in this browser.");
    }
  };

  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="col-span-12 px-8 py-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Call Scripts
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Suggested responses for common objections
        </p>
      </div>

      {/* ================= SCRIPTS GRID ================= */}
      <div className="col-span-12 grid grid-cols-12 gap-6 p-8">
        {scripts.map((item, idx) => (
          <div key={idx} className="col-span-6">
            <Card
              title={item.title}
              actions={
                <Badge
                  label={item.priority.toUpperCase()}
                  variant={item.priority}
                />
              }
            >
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
                    Objection
                  </p>
                  <p className="text-white">
                    {item.objection}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
                    Suggested Response
                  </p>
                  <p className="text-white">
                    {item.response}
                  </p>
                </div>

                <div className="pt-3">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => copyScript(item)}
                  >
                    Copy Script
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
