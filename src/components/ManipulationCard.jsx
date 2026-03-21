import React from "react";
import { motion } from "framer-motion";
import ConfidenceBar from "./ConfidenceBar";
import "./ManipulationCard.css";

function getStatus(m, source) {
  if (source === "cnn") {
    // Check if CNN confirmed this manipulation
    const cnnConfirmed = m.cnn_confirmed || m.confirmed;
    const cnnProb = m.cnn_probability ?? m.probability ?? 0;

    if (cnnConfirmed) return "confirmed";
    if (cnnProb === 0 || (m.cnn_evidence && m.cnn_evidence.toLowerCase().includes("not applicable"))) return "na";
    return "clean";
  } else if (source === "rule") {
    // Check if Rule Engine confirmed this manipulation
    if (m.rule_confirmed) return "confirmed";

    // If there's rule evidence, it was checked
    const ruleEvidence = m.rule_evidence || m.evidence;
    if (!ruleEvidence || ruleEvidence.toLowerCase().includes("not applicable")) return "na";

    // If evidence exists but not confirmed, it was checked but not detected
    return "clean";
  }

  // Fallback for backward compatibility
  if (m.confirmed) return "confirmed";
  if (m.probability === 0 || (m.evidence && m.evidence.toLowerCase().includes("not applicable"))) return "na";
  return "clean";
}

export default function ManipulationCard({ manipulation, index, source = "cnn" }) {
  const status = getStatus(manipulation, source);

  // Extract source-specific data
  const confidence = source === "cnn"
    ? (manipulation.cnn_probability ?? manipulation.probability ?? 0)
    : null;

  let evidence;
  if (source === "cnn") {
    evidence = manipulation.cnn_evidence || manipulation.evidence;
  } else {
    // For Rule Engine, show what was checked and the result
    if (manipulation.rule_confirmed) {
      evidence = manipulation.rule_evidence || `Rule Engine verified this manipulation.`;
    } else if (manipulation.rule_evidence) {
      evidence = manipulation.rule_evidence;
    } else {
      // Rule was checked but no specific evidence
      evidence = `Rule Engine checked for ${manipulation.display_name} but did not detect it.`;
    }
  }

  const explanation = manipulation.explanation;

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
          {status === "confirmed" && "CONFIRMED"}
          {status === "clean" && "NOT DETECTED"}
          {status === "na" && "N/A"}
        </span>
      </div>

      {source === "cnn" && confidence !== null && (
        <div className="manip-confidence">
          <span className="manip-label">Confidence</span>
          <ConfidenceBar probability={confidence} delay={index * 100} />
          <span className="manip-confidence-percentage">{Math.round(confidence * 100)}%</span>
        </div>
      )}

      {evidence && (
        <div className="manip-evidence">
          <span className="manip-label">Evidence</span>
          <p className="mono manip-evidence-text">{evidence}</p>
        </div>
      )}

      {explanation && source === "cnn" && (
        <div className="manip-explanation">
          <span className="manip-label">Explanation</span>
          <p className="manip-explanation-text">{explanation}</p>
        </div>
      )}
    </motion.div>
  );
}
