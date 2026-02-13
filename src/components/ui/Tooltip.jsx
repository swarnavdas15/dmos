// src/components/ui/Tooltip.jsx
import { useState } from "react";

export default function Tooltip({ text, children }) {
  const [show, setShow] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}

      {show && (
        <div
          className="absolute z-50 bottom-full mb-2 px-3 py-1.5 rounded-md text-xs whitespace-nowrap"
          style={{
            background: "var(--bg-panel)",
            color: "var(--text-main)",
            border: "1px solid #2a2a2a",
          }}
        >
          {text}
        </div>
      )}
    </div>
  );
}
