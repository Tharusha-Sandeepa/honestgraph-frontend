import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./LoadingOverlay.css";

const MESSAGES = [
  "Detecting chart structure...",
  "Running neural network analysis...",
  "Verifying with rule engine...",
  "Generating explanation...",
  "Building your report...",
];

export default function LoadingOverlay({ visible }) {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    if (!visible) { setMsgIdx(0); return; }
    const interval = setInterval(() => {
      setMsgIdx(i => (i + 1) % MESSAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="loading-content">
            <div className="loading-spinner">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                <circle cx="28" cy="28" r="24" stroke="var(--border)" strokeWidth="3"/>
                <circle cx="28" cy="28" r="24" stroke="var(--accent)" strokeWidth="3"
                  strokeLinecap="round" strokeDasharray="30 120"
                  style={{ transformOrigin: "center", animation: "spin 1s linear infinite" }}/>
              </svg>
              <div className="loading-logo">
                <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
                  <path d="M4 20 L9 11 L14 15 L19 7 L24 13" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={msgIdx}
                className="loading-message"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {MESSAGES[msgIdx]}
              </motion.p>
            </AnimatePresence>

            <div className="loading-dots">
              {[0, 1, 2].map(i => (
                <span key={i} className="dot" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
