import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import "./LoginPage.css";

const loginBg = process.env.PUBLIC_URL + "/login-bg.png";

const FEATURES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    label: "Neural network detection",
    desc: "CNN-based analysis across 4 manipulation types",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    label: "Rule-based verification",
    desc: "Statistical heuristics cross-check every finding",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
    ),
    label: "Automated PDF report",
    desc: "Full audit trail with explanations generated instantly",
  },
];

export default function LoginPage() {
  const { user, loading, signInWithGoogle } = useAuth();
  const [signing, setSigning] = useState(false);
  const [error, setError] = useState("");

  if (loading) return null;
  if (user) return <Navigate to="/dashboard" replace />;

  const handleSignIn = async () => {
    setSigning(true);
    setError("");
    try {
      await signInWithGoogle();
    } catch {
      setError("Sign-in failed. Please try again.");
      setSigning(false);
    }
  };

  return (
    <div className="login-layout">

      {/* ── Left panel ── */}
      <div className="login-panel-left">
        <div className="login-panel-inner">
          <div className="login-brand">
            <div className="login-logo-mark">
              <svg width="30" height="30" viewBox="0 0 28 28" fill="none">
                <path d="M4 20 L9 11 L14 15 L19 7 L24 13"
                  stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="24" cy="13" r="2.5" fill="white" />
              </svg>
            </div>
            <span className="login-brand-name">HonestGraph</span>
          </div>

          <div className="login-hero">
            <h1 className="login-hero-title">
              Detect chart <span className="login-hero-accent">manipulation</span><br />
              with AI.
            </h1>
            <p className="login-hero-sub">
              Visual integrity auditing for journalists, analysts, and fact-checkers who can't afford to be misled.
            </p>
          </div>

          <ul className="login-features">
            {FEATURES.map((f, i) => (
              <li key={i} className="login-feature-item">
                <div className="login-feature-icon">{f.icon}</div>
                <div className="login-feature-text">
                  <p className="login-feature-label">{f.label}</p>
                  <p className="login-feature-desc">{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>

        </div>
      </div>

      {/* ── Right panel ── */}
      <div className="login-panel-right" style={{ backgroundImage: `url(${loginBg})` }}>
        <div className="login-panel-right-overlay" />        <motion.div
          className="login-form-area"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="login-form-header">
            <h2 className="login-form-title">Welcome back</h2>
            <p className="login-form-sub">Sign in to start auditing charts</p>
          </div>

          <button
            className="google-btn"
            onClick={handleSignIn}
            disabled={signing}
          >
            {signing ? (
              <span className="google-btn-inner">
                <span className="btn-spinner" />
                Signing in…
              </span>
            ) : (
              <span className="google-btn-inner">
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Continue with Google
              </span>
            )}
          </button>

          {error && (
            <div className="login-error">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          <div className="login-divider">
            <span>Secure · Private · No passwords</span>
          </div>

          {/* ── Animated Charts Showcase ── */}
          <div className="login-charts-showcase">
            {/* Bar Chart */}
            <div className="chart-card">
              <svg className="chart-svg" viewBox="0 0 120 80" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <linearGradient id="barGrad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00d4aa" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#00d4aa" stopOpacity="0.3" />
                  </linearGradient>
                  <linearGradient id="barGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0.3" />
                  </linearGradient>
                  <linearGradient id="barGrad3" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                {/* Grid lines */}
                <line x1="10" y1="20" x2="115" y2="20" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                <line x1="10" y1="35" x2="115" y2="35" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                <line x1="10" y1="50" x2="115" y2="50" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                <line x1="10" y1="65" x2="115" y2="65" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                {/* Bars */}
                <rect className="chart-bar bar-1" x="14" y="65" width="10" rx="2" fill="url(#barGrad1)" />
                <rect className="chart-bar bar-2" x="28" y="65" width="10" rx="2" fill="url(#barGrad2)" />
                <rect className="chart-bar bar-3" x="42" y="65" width="10" rx="2" fill="url(#barGrad1)" />
                <rect className="chart-bar bar-4" x="56" y="65" width="10" rx="2" fill="url(#barGrad3)" />
                <rect className="chart-bar bar-5" x="70" y="65" width="10" rx="2" fill="url(#barGrad2)" />
                <rect className="chart-bar bar-6" x="84" y="65" width="10" rx="2" fill="url(#barGrad1)" />
                <rect className="chart-bar bar-7" x="98" y="65" width="10" rx="2" fill="url(#barGrad3)" />
              </svg>
              <span className="chart-card-label">Analysis Results</span>
            </div>

            {/* Line Chart */}
            <div className="chart-card">
              <svg className="chart-svg" viewBox="0 0 120 80" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <linearGradient id="lineAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00d4aa" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#00d4aa" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Grid lines */}
                <line x1="10" y1="15" x2="115" y2="15" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                <line x1="10" y1="35" x2="115" y2="35" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                <line x1="10" y1="55" x2="115" y2="55" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                {/* Area fill */}
                <path className="chart-area" d="M10,55 L25,45 L40,50 L55,30 L70,35 L85,20 L100,25 L115,15 L115,65 L10,65 Z" fill="url(#lineAreaGrad)" />
                {/* Line */}
                <polyline className="chart-line" points="10,55 25,45 40,50 55,30 70,35 85,20 100,25 115,15" fill="none" stroke="#00d4aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                {/* Dots */}
                <circle className="chart-dot dot-1" cx="10" cy="55" r="2.5" fill="#0c1117" stroke="#00d4aa" strokeWidth="1.5" />
                <circle className="chart-dot dot-2" cx="40" cy="50" r="2.5" fill="#0c1117" stroke="#00d4aa" strokeWidth="1.5" />
                <circle className="chart-dot dot-3" cx="70" cy="35" r="2.5" fill="#0c1117" stroke="#00d4aa" strokeWidth="1.5" />
                <circle className="chart-dot dot-4" cx="100" cy="25" r="2.5" fill="#0c1117" stroke="#00d4aa" strokeWidth="1.5" />
                <circle className="chart-dot dot-5" cx="115" cy="15" r="2.5" fill="#0c1117" stroke="#6366f1" strokeWidth="1.5" />
              </svg>
              <span className="chart-card-label">Integrity Trends</span>
            </div>

            {/* Donut Chart */}
            <div className="chart-card">
              <svg className="chart-svg" viewBox="0 0 80 80" preserveAspectRatio="xMidYMid meet">
                <g className="donut-ring">
                  <circle cx="40" cy="40" r="28" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                  <circle className="donut-seg seg-1" cx="40" cy="40" r="28" fill="none" stroke="#00d4aa" strokeWidth="8" strokeDasharray="0 176" strokeLinecap="round" transform="rotate(-90 40 40)" />
                  <circle className="donut-seg seg-2" cx="40" cy="40" r="28" fill="none" stroke="#6366f1" strokeWidth="8" strokeDasharray="0 176" strokeLinecap="round" transform="rotate(-90 40 40)" />
                  <circle className="donut-seg seg-3" cx="40" cy="40" r="28" fill="none" stroke="#a855f7" strokeWidth="8" strokeDasharray="0 176" strokeLinecap="round" transform="rotate(-90 40 40)" />
                </g>
                <text x="40" y="38" textAnchor="middle" fill="#f0f0f5" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">87%</text>
                <text x="40" y="49" textAnchor="middle" fill="rgba(240,240,245,0.45)" fontSize="6" fontFamily="Inter, sans-serif">accuracy</text>
              </svg>
              <span className="chart-card-label">Detection Rate</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
