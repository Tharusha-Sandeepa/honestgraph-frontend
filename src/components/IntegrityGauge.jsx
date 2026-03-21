import React, { useEffect, useState } from "react";
import "./IntegrityGauge.css";

function getColor(risk) {
  if (risk === 0)   return "var(--success)";
  if (risk <= 25)   return "var(--success)";
  if (risk <= 50)   return "var(--warning)";
  return "var(--danger)";
}

function getLabel(risk) {
  if (risk === 0)  return "No Risk";
  if (risk <= 25)  return "Low Risk";
  if (risk <= 50)  return "Moderate Risk";
  if (risk <= 75)  return "High Risk";
  return "Critical Risk";
}

export default function IntegrityGauge({ score }) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => setAnimated(score), 100);
    return () => clearTimeout(timeout);
  }, [score]);

  const color = getColor(score);

  return (
    <div className="gauge-wrapper">
      <div className="gauge-container">
        <svg width="220" height="130" viewBox="0 0 220 130" className="gauge-svg">
          {/* Track */}
          <path
            d="M 20 110 A 90 90 0 0 1 200 110"
            fill="none"
            stroke="var(--border)"
            strokeWidth="14"
            strokeLinecap="round"
          />
          {/* Filled arc */}
          <path
            d="M 20 110 A 90 90 0 0 1 200 110"
            fill="none"
            stroke={color}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${Math.PI * 90}`}
            strokeDashoffset={`${Math.PI * 90 - (animated / 100) * Math.PI * 90}`}
            style={{ transition: "stroke-dashoffset 1.5s cubic-bezier(0.34,1.56,0.64,1), stroke 0.5s ease" }}
          />
          {/* Glow */}
          <path
            d="M 20 110 A 90 90 0 0 1 200 110"
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${Math.PI * 90}`}
            strokeDashoffset={`${Math.PI * 90 - (animated / 100) * Math.PI * 90}`}
            opacity="0.25"
            style={{ transition: "stroke-dashoffset 1.5s cubic-bezier(0.34,1.56,0.64,1), stroke 0.5s ease" }}
          />
        </svg>

        <div className="gauge-center">
          <div
            className="gauge-score"
            style={{ color }}
          >
            {Math.round(animated)}
            <span className="gauge-pct">%</span>
          </div>
          <div className="gauge-label" style={{ color }}>{getLabel(score)}</div>
        </div>
      </div>
      <p className="gauge-caption">Risk Score</p>
    </div>
  );
}
