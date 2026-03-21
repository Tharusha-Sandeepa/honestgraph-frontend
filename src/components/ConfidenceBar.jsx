import React, { useEffect, useState } from "react";
import "./ConfidenceBar.css";

export default function ConfidenceBar({ probability = 0, delay = 0 }) {
  const [width, setWidth] = useState(0);
  const pct = Math.round(probability * 100);

  useEffect(() => {
    const t = setTimeout(() => setWidth(pct), 150 + delay);
    return () => clearTimeout(t);
  }, [pct, delay]);

  const isDanger  = pct >= 70;
  const isWarning = pct >= 40 && pct < 70;
  const gradient  = isDanger
    ? "linear-gradient(90deg,#ef4444,#f87171)"
    : isWarning
    ? "linear-gradient(90deg,#f59e0b,#fbbf24)"
    : "linear-gradient(90deg,#00d4aa,#33ddb8)";
  const glow      = isDanger
    ? "rgba(239,68,68,0.55)"
    : isWarning
    ? "rgba(245,158,11,0.55)"
    : "rgba(0,212,170,0.55)";
  const color = isDanger ? "var(--danger)" : isWarning ? "var(--warning)" : "var(--accent)";

  return (
    <div className="confidence-bar-wrapper">
      <div className="confidence-track">
        <div
          className="confidence-fill"
          style={{
            width: `${width}%`,
            background: gradient,
            boxShadow: `0 0 8px ${glow}`,
            transition: `width 0.85s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
          }}
        />
      </div>
      <span className="confidence-value" style={{ color }}>{pct}%</span>
    </div>
  );
}
