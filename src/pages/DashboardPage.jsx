import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import UploadZone from "../components/UploadZone";
import HealthIndicator from "../components/HealthIndicator";
import LoadingOverlay from "../components/LoadingOverlay";
import { analyseChart, validateChart } from "../services/api";
import "./DashboardPage.css";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.13, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.52, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const FEATURES = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    name: "4 Manipulation Types",
    desc: "Truncation · Scaling · 3D Effect · Misleading Colors",
    accent: "var(--accent)",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    ),
    name: "Bar · Line · Pie",
    desc: "All major statistical chart formats",
    accent: "var(--indigo)",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    name: "PDF Report",
    desc: "Full report with evidence & explanations",
    accent: "#8b5cf6",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    name: "Hybrid AI",
    desc: "CNN + LLM analysis pipeline",
    accent: "#f59e0b",
  },
];

export default function DashboardPage({ theme, onToggleTheme, onResult }) {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileSelect = (f) => {
    setFile(f);
    setError("");
    if (f) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(f);
    } else {
      setPreview(null);
    }
  };

  const handleAnalyse = async () => {
    if (!file) { setError("Please upload a chart image first."); return; }
    setError("");
    setLoading(true);
    try {
      const validation = await validateChart(file);
      if (validation.valid === false) {
        setError(`Image rejected: ${validation.message || "Not recognised as a valid chart."}`);
        setLoading(false);
        return;
      }
      const result = await analyseChart(file);
      onResult({ result, preview });
      navigate("/results");
    } catch (err) {
      setError(err.message || "Analysis failed. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-page">
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />
      <LoadingOverlay visible={loading} />

      <motion.main
        className="dashboard-main"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* ── Hero ── */}
        <motion.div className="dashboard-hero" variants={itemVariants}>
          <div className="hero-top-row">
            <div className="hero-eyebrow">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              Hybrid AI Detection
            </div>
            <HealthIndicator />
          </div>

          <h1 className="hero-title">
            Analyse a Chart
            <span className="hero-gradient-text"> with AI</span>
          </h1>
          <p className="hero-subtitle">
            Upload a bar, line, or pie chart to detect visual manipulations using hybrid AI.
          </p>
        </motion.div>

        {/* ── Upload Card ── */}
        <motion.div className="upload-card" variants={itemVariants}>
          <UploadZone
            onFileSelect={handleFileSelect}
            file={file}
            preview={preview}
          />

          <div className="dashboard-controls">
            {error && (
              <div className="dashboard-error">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {error}
              </div>
            )}

            <button
              className={`btn-analyse ${!file ? "disabled" : ""}`}
              onClick={handleAnalyse}
              disabled={!file || loading}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              Analyse Chart
            </button>
          </div>
        </motion.div>

        {/* ── Feature Strip ── */}
        <motion.div className="feature-strip" variants={itemVariants}>
          {FEATURES.map((feat, i) => (
            <motion.div
              key={feat.name}
              className="feature-item"
              style={{ "--feat-accent": feat.accent }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.5 + i * 0.09, ease: "easeOut" }}
              whileHover={{ y: -5, transition: { duration: 0.22 } }}
            >
              <div className="feature-icon">{feat.icon}</div>
              <div className="feature-text">
                <span className="feature-name">{feat.name}</span>
                <span className="feature-desc">{feat.desc}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.main>
    </div>
  );
}
