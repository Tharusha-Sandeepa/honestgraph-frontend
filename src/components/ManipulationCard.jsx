import React from "react";
import { motion } from "framer-motion";
import ConfidenceBar from "./ConfidenceBar";
import "./ManipulationCard.css";

/**
 * Determine the display status of a manipulation card.
 *
 * For CNN cards: confirmed / clean / na
 * For Rule Engine cards: confirmed / override / clean / na
 */
function getStatus(m, source) {
  if (source === "cnn") {
    const cnnConfirmed = m.cnn_confirmed || false;
    const cnnProb = m.cnn_probability ?? m.probability ?? 0;

    if (cnnConfirmed) return "confirmed";
    if (cnnProb === 0) return "na";
    return "clean";
  }

  if (source === "rule") {
    const ruleConfirmed = m.rule_confirmed || false;
    const cnnOverride = m.cnn_override || false;

    if (ruleConfirmed) return "confirmed";
    if (cnnOverride) return "override";

    const prob = m.cnn_probability ?? m.probability ?? 0;
    if (prob === 0) return "na";

    return "clean";
  }

  // Fallback
  if (m.confirmed) return "confirmed";
  if (m.probability === 0) return "na";
  return "clean";
}

export default function ManipulationCard({ manipulation, index, source = "cnn" }) {
  const status = getStatus(manipulation, source);

  // CNN source: show confidence bar and CNN evidence
  if (source === "cnn") {
    const confidence = manipulation.cnn_probability ?? manipulation.probability ?? 0;
    const evidence = manipulation.cnn_evidence || manipulation.evidence || "";
    const explanation = manipulation.explanation || "";

    return (
      <motion.div
        className={`manip-card manip-${status}`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, delay: index * 0.1, ease: "easeOut" }}
      >
        <div className="manip-card-header">
          <h3 className="manip-title">{manipulation.display_name}</h3>
          <span className={`manip-badge badge-${status}`}>
            {status === "confirmed" && "DETECTED"}
            {status === "clean" && "NOT DETECTED"}
            {status === "na" && "N/A"}
          </span>
        </div>

        {confidence !== null && confidence !== undefined && (
          <div className="manip-confidence">
            <span className="manip-label">Confidence</span>
            <ConfidenceBar probability={confidence} delay={index * 100} />
            <span className="manip-confidence-percentage">{Math.round(confidence * 100)}%</span>
          </div>
        )}

        {evidence && (
          <div className="manip-evidence">
            <span className="manip-label">CNN Finding</span>
            <p className="mono manip-evidence-text">{evidence}</p>
          </div>
        )}

        {explanation && (
          <div className="manip-explanation">
            <span className="manip-label">Explanation</span>
            <p className="manip-explanation-text">{explanation}</p>
          </div>
        )}
      </motion.div>
    );
  }

  // ── Rule Engine source ──
  const ruleEvidence = manipulation.rule_evidence || "";

  return (
    <motion.div
      className={`manip-card manip-${status}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.1, ease: "easeOut" }}
    >
      <div className="manip-card-header">
        <h3 className="manip-title">{manipulation.display_name}</h3>
        <span className={`manip-badge badge-${status}`}>
          {status === "confirmed" && "DETECTED"}
          {status === "override" && "CNN OVERRIDE"}
          {status === "clean" && "NOT DETECTED"}
          {status === "na" && "N/A"}
        </span>
      </div>

      {ruleEvidence && (
        <div className="manip-evidence">
          <span className="manip-label">Rule Engine Finding</span>
          <p className="mono manip-evidence-text">{ruleEvidence}</p>
        </div>
      )}
    </motion.div>
  );
}
