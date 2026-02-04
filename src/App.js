import React, { useState } from "react";
import UploadForm from "./components/UploadForm";
import ResultPanel from "./components/ResultPanel";
import DetectionOverlay from "./components/DetectionOverlay";

import "./App.css";

function App() {
  const [result, setResult] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleResult = (data) => {
    setResult(data);
    setIsAnalyzing(false);
  };

  const handleAnalysisStart = () => {
    setIsAnalyzing(true);
  };

  const handleReset = () => {
    setResult(null);
    setImagePreview(null);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="header-brand">
            <div className="header-logo">HG</div>
            <div className="header-text">
              <h1>HonestGraph</h1>
              <p>AI-Powered Visual Integrity Auditing System</p>
            </div>
          </div>
          <div className="header-badge">
            <span className="header-badge-dot"></span>
            System Ready
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        <div className="main-grid">
          {/* Upload Section */}
          <div className="upload-section">
            <UploadForm
              onResult={handleResult}
              setImagePreview={setImagePreview}
              onAnalysisStart={handleAnalysisStart}
              onReset={handleReset}
              isAnalyzing={isAnalyzing}
            />
          </div>

          {/* Results Section */}
          <div className="results-container">
            {result ? (
              <>
                <ResultPanel result={result} />
                {result.report?.detected_elements && (
                  <DetectionOverlay
                    image={imagePreview}
                    detections={result.report.detected_elements}
                  />
          )}
              </>
            ) : (
              <div className="card">
                <div className="empty-state">
                  <div className="empty-icon">📊</div>
                  <h3>No Chart Analyzed Yet</h3>
                  <p>
                    Upload a chart image and click "Analyze Chart" to detect potential
                    visual manipulations and integrity issues.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <span className="footer-brand">HonestGraph</span>
          <div className="footer-info">
            <span>Final Year Project</span>
            <span className="footer-divider"></span>
            <span>IIT · University of Westminster</span>
            <span className="footer-divider"></span>
            <span>W1954123 | 20221152</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
