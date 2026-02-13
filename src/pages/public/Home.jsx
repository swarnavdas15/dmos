import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as THREE from "three";
import HALO from "vanta/dist/vanta.halo.min";
import { syncLeadToStore } from "../../services/n8n.js";

const captions = [
  "Leads are not missed",
  "Agents are not confused",
  "Owners don't guess anymore",
];

export default function Home() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  // 🔥 VANTA REFS
  const vantaRef = useRef(null);
  const vantaEffect = useRef(null);

  // Caption rotation (unchanged)
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % captions.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  // 🔥 INIT VANTA HALO
  useEffect(() => {
    if (!vantaEffect.current) {
      vantaEffect.current = HALO({
        el: vantaRef.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        baseColor: 0x931329,
        backgroundColor: 0x010101,
        amplitudeFactor: 1.4,
        xOffset: -0.08,
        yOffset: -0.05,
        size: 0.9,
      });
    }

    // 🔒 CLEANUP (VERY IMPORTANT)
    return () => {
      if (vantaEffect.current) {
        vantaEffect.current.destroy();
        vantaEffect.current = null;
      }
    };
  }, []);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", source: "Website" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitLead = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // n8n workflow: Lead Intake webhook trigger from public lead form.
      await syncLeadToStore(formData);
      alert("Lead submitted successfully! Check the dashboard.");
      setFormData({ name: "", phone: "", source: "Website" });
      setShowForm(false);
    } catch {
      alert("Failed to submit lead. Please try again.");
    }
    setIsSubmitting(false);
  };

  return (
    <div
      ref={vantaRef}
      className="min-h-screen w-full relative overflow-hidden"
    >
      {/* OPTIONAL EXTRA GLOW (tumhara original) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,9,20,0.18),transparent_65%)]" />

      {/* ================= CONTENT ================= */}
      <div className="relative z-10">
        {/* Header */}
        <header className="flex items-center justify-between px-10 py-4">
          <h1 className="text-white text-3xl font-semibold">
            PURO <span className="text-[var(--red-main)]">TECH.</span>
          </h1>

          <div className="flex gap-3">
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-[var(--red-main)] text-white px-5 py-2 rounded-md hover:opacity-90 transition"
            >
              Submit Lead
            </button>
            <button
              onClick={() => navigate("/login")}
              className="border border-gray-700 text-white px-5 py-2 rounded-md hover:border-gray-500 transition"
            >
              Enter Demo
            </button>
          </div>
        </header>

        {/* LEAD FORM MODAL */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-[var(--bg-panel)] p-6 rounded-lg w-96">
              <h3 className="text-white text-lg font-semibold mb-4">Submit New Lead</h3>
              <form onSubmit={handleSubmitLead} className="space-y-4">
                <input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-2 bg-[var(--bg-card)] text-white rounded"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full p-2 bg-[var(--bg-card)] text-white rounded"
                  required
                />
                <select
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  className="w-full p-2 bg-[var(--bg-card)] text-white rounded"
                >
                  <option value="Website">Website</option>
                  <option value="Facebook Ad">Facebook Ad</option>
                  <option value="Google Ad">Google Ad</option>
                </select>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[var(--red-main)] text-white px-4 py-2 rounded disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="border border-gray-700 text-white px-4 py-2 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* HERO */}
        <main className="grid grid-cols-12 items-center px-10 pt-28">
          {/* LEFT */}
          <div className="col-span-7 pl-5">
            <h1 className="text-white text-8xl font-bold tracking-wide">
              D<span className="text-[var(--red-main)]">MO</span>S
            </h1>

            <h2 className="text-4xl md:text-5xl font-semibold text-white leading-tight min-h-[140px] transition-all duration-500">
              {captions[index]}
            </h2>

            <p className="mt-2 text-[var(--text-muted)] max-w-xl">
              DMOS is a marketing operations system that brings clarity, control,
              and accountability to leads, agents, and decisions.
            </p>

            <div className="mt-10 flex gap-4">
              <button
                onClick={() => navigate("/login")}
                className="bg-[var(--red-main)] text-white px-6 py-3 rounded-md font-medium"
              >
                Enter Demo
              </button>

              <button
                onClick={() => setShowForm(true)}
                className="border border-gray-700 text-white px-6 py-3 rounded-md hover:border-gray-500 transition"
              >
                See How It Works
              </button>
            </div>
          </div>

          {/* RIGHT AVATARS */}
          <div className="col-span-5 flex justify-center relative">
            <div className="absolute w-[380px] h-[380px] rounded-full bg-[rgba(229,9,20,0.25)] blur-3xl" />

            <img
              src="https://raw.githubusercontent.com/swarnavdas15/personal-doc/refs/heads/main/document/boy-mascot.png"
              alt="PURO TECH Avatar"
              className="relative z-10 w-80 drop-shadow-2xl"
            />

            <img
              src="https://raw.githubusercontent.com/swarnavdas15/personal-doc/refs/heads/main/document/girl-mascot.png"
              alt="PURO TECH Avatar"
              className="relative z-10 w-72 drop-shadow-2xl"
            />
          </div>
        </main>

        {/* Footer */}
        <div className="absolute mt-10 left-10 text-xs text-gray-500">
          Powered by PURO TECH. • Demo Environment
        </div>
      </div>
    </div>
  );
}
