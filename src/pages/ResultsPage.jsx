import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import IntegrityGauge from "../components/IntegrityGauge";
import ManipulationCard from "../components/ManipulationCard";
import PdfViewer from "../components/PdfViewer";
import "./ResultsPage.css";

const CHART_TYPE_LABELS = { bar: "Bar Chart", line: "Line Chart", pie: "Pie Chart" };

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] },
});

export default function ResultsPage({ theme, onToggleTheme, resultData, onReset }) {
  const navigate = useNavigate();

  if (!resultData) {
    navigate("/dashboard", { replace: true });
    return null;
  }

  const { result, preview } = resultData;
  const riskScore = Math.round((result.confirmed_count / 4) * 100);

  const sorted = [...(result.manipulations || [])].sort((a, b) => {
    if (a.confirmed && !b.confirmed) return -1;
    if (!a.confirmed && b.confirmed) return 1;
    return b.probability - a.probability;
  });

  const handleAnalyseAnother = () => {
    onReset();
    navigate("/dashboard");
  };

  return (
    <div className="results-page">
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />

      <motion.main
        className="results-main"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        {/* ── Banner ── */}
        <motion.div
          className={`results-banner ${result.is_manipulated ? "banner-manipulated" : "banner-clean"}`}
          {...fadeUp(0.05)}
        >
          <div className="banner-left">
            <h1 className="banner-title">Chart Integrity Report</h1>
            <div className="banner-badges">
              <span className="badge-chart-type">
                {CHART_TYPE_LABELS[result.chart_type] || result.chart_type}
              </span>
              <span className={`badge-verdict ${result.is_manipulated ? "verdict-fail" : "verdict-pass"}`}>
                {result.is_manipulated ? "MANIPULATED" : "CLEAN"}
              </span>
            </div>
          </div>
          <div className="banner-right">
            {result.summary && (
              <p className="banner-summary">{result.summary}</p>
            )}
          </div>
        </motion.div>

        {/* ── Top grid: image + gauge ── */}
        <motion.div className="results-top-grid" {...fadeUp(0.18)}>
          <div className="results-image-card">
            <p className="card-label">Analysed Chart</p>
            {preview && (
              <img src={preview} alt="Analysed chart" className="results-image" />
            )}
          </div>

          <div className="results-gauge-card">
            <p className="card-label">Risk Score</p>
            <IntegrityGauge score={riskScore} />
            <div className="gauge-stats">
              <div className="stat">
                <span className="stat-value" style={{ color: "var(--danger)" }}>{result.confirmed_count}</span>
                <span className="stat-label">Confirmed</span>
              </div>
              <div className="stat-divider"/>
              <div className="stat">
                <span className="stat-value">{result.manipulations?.length || 4}</span>
                <span className="stat-label">Checked</span>
              </div>
              <div className="stat-divider"/>
              <div className="stat">
                <span className="stat-value" style={{ color: "var(--accent)" }}>
                  {Math.round((result.type_confidence || 0) * 100)}%
                </span>
                <span className="stat-label">Type conf.</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Manipulation Analysis ── */}
        <motion.section className="results-section" {...fadeUp(0.32)}>
          <h2 className="section-title">Manipulation Analysis</h2>

          {/* CNN Analysis Section */}
          <div className="analysis-subsection">
            <h3 className="subsection-title">
              <span className="subsection-icon">🧠</span>
              CNN Deep Learning Analysis
            </h3>
            <div className="manipulation-grid">
              {sorted.map((m, i) => (
                <ManipulationCard
                  key={`cnn-${m.class_name}`}
                  manipulation={m}
                  index={i}
                  source="cnn"
                />
              ))}
            </div>
          </div>

          {/* Rule Engine Analysis Section */}
          <div className="analysis-subsection">
            <h3 className="subsection-title">
              <span className="subsection-icon">⚙️</span>
              Rule Engine Analysis
            </h3>
            <div className="manipulation-grid">
              {sorted.map((m, i) => (
                <ManipulationCard
                  key={`rule-${m.class_name}`}
                  manipulation={m}
                  index={i}
                  source="rule"
                />
              ))}
            </div>
          </div>

          {/* Summary Section */}
          <div className="analysis-summary">
            <h3 className="subsection-title">
              <span className="subsection-icon">📊</span>
              Analysis Summary
            </h3>
            <div className="summary-content">
              <div className="summary-grid">
                {sorted.map((m) => {
                  const cnnDetected = m.cnn_confirmed || m.confirmed;
                  const ruleDetected = m.rule_confirmed || false;

                  let icon = "⚪";
                  let statusText = "";
                  if (cnnDetected && ruleDetected) {
                    icon = "✅";
                    statusText = "Both systems detected";
                  } else if (cnnDetected && !ruleDetected) {
                    icon = "🧠";
                    statusText = "CNN detected only";
                  } else if (!cnnDetected && ruleDetected) {
                    icon = "⚙️";
                    statusText = "Rule Engine detected only";
                  } else {
                    icon = "✓";
                    statusText = "Not detected by either system";
                  }

                  return (
                    <div key={`summary-${m.class_name}`} className="summary-bullet">
                      <span className="summary-icon">{icon}</span>
                      <div className="summary-details">
                        <span className="summary-name">{m.display_name}</span>
                        <span className="summary-status">{statusText}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.section>

        {/* ── PDF viewer ── */}
        {result.pdf_url && (
          <motion.section className="results-section" {...fadeUp(0.42)}>
            <h2 className="section-title">Full Report</h2>
            <PdfViewer pdfUrl={result.pdf_url} />
          </motion.section>
        )}

        {/* ── Footer action ── */}
        <motion.div className="results-footer" {...fadeUp(0.5)}>
          <button className="btn-another" onClick={handleAnalyseAnother}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            Analyse Another Chart
          </button>
        </motion.div>
      </motion.main>
    </div>
  );
}
