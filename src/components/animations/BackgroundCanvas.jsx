// src/components/animations/BackgroundCanvas.jsx
import { useEffect } from "react";

export default function BackgroundCanvas() {
  useEffect(() => {
    // Placeholder for Three.js / particles / canvas logic
    // Intentionally lightweight for demo
  }, []);

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0a0a] to-black opacity-90 z-0" />
  );
}
