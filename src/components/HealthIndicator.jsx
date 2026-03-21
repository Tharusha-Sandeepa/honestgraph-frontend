import React, { useEffect, useState } from "react";
import { checkHealth } from "../services/api";
import "./HealthIndicator.css";

export default function HealthIndicator() {
  const [status, setStatus] = useState("checking"); // "online" | "offline" | "checking"

  useEffect(() => {
    const check = async () => {
      try {
        await checkHealth();
        setStatus("online");
      } catch {
        setStatus("offline");
      }
    };
    check();
  }, []);

  return (
    <div className={`health-indicator health-${status}`} title={`Backend ${status}`}>
      <span className="health-dot" />
      <span className="health-label">
        {status === "checking" ? "Checking..." : status === "online" ? "Backend ready" : "Backend offline"}
      </span>
    </div>
  );
}
