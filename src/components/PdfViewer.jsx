import React, { useState, useEffect } from "react";
import { getReportUrl } from "../services/api";
import "./PdfViewer.css";

export default function PdfViewer({ pdfUrl }) {
  const fullUrl = getReportUrl(pdfUrl);
  const [blobUrl, setBlobUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {
    let objectUrl = null;
    setLoading(true);
    setFetchError(null);

    fetch(fullUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`Could not load report (HTTP ${res.status})`);
        return res.blob();
      })
      .then((blob) => {
        objectUrl = URL.createObjectURL(blob);
        setBlobUrl(objectUrl);
        setLoading(false);
      })
      .catch((err) => {
        setFetchError(err.message);
        setLoading(false);
      });

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [fullUrl]);

  const handleDownload = () => {
    if (!blobUrl) return;
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = pdfUrl.split("/").pop() || "honestgraph_report.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="pdf-viewer">
      <div className="pdf-header">
        <h3 className="pdf-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
          PDF Integrity Report
        </h3>
        <button
          className={`btn-download ${!blobUrl ? "btn-download-disabled" : ""}`}
          onClick={handleDownload}
          disabled={!blobUrl}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Download Report
        </button>
      </div>

      <div className="pdf-frame-wrapper">
        {loading && (
          <div className="pdf-status">
            <div className="pdf-spinner" />
            <span>Loading report…</span>
          </div>
        )}
        {fetchError && (
          <div className="pdf-status pdf-status-error">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {fetchError}
          </div>
        )}
        {blobUrl && (
          <iframe
            src={blobUrl}
            title="Chart Integrity PDF Report"
            className="pdf-frame"
            allow="fullscreen"
          />
        )}
      </div>
    </div>
  );
}
