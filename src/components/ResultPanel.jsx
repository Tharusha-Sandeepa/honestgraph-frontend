// import React from "react";

// const ResultPanel = ({ result }) => {
//   if (!result || !result.success) return null;

//   const r = result.report;
//   const statusClass = r.is_manipulated ? "status bad" : "status good";

//   return (
//     <div className="card">
//       <h2>Analysis Result</h2>

//       <div className={statusClass}>
//         {r.is_manipulated ? "⚠️ Manipulated Chart" : "✅ Clean Chart"}
//       </div>

//       <p>
//         <strong>Confidence:</strong>{" "}
//         {(r.overall_confidence * 100).toFixed(1)}%
//       </p>

//       <p><strong>Explanation</strong></p>
//       <p>{r.explanation}</p>

//       <p><strong>Recommendation</strong></p>
//       <p>{r.recommendation}</p>

//       {r.warnings && (
//         <div className="warning">
//           {r.warnings.map((w, i) => (
//             <p key={i}>{w}</p>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ResultPanel;

import React from "react";

const ResultPanel = ({ result }) => {
  if (!result || !result.success) {
    return (
      <div className="card animate-fadeIn">
        <div className="card-header">
          <div className="card-icon card-icon--warning">⚠️</div>
          <div>
            <h2 className="card-title">Analysis Error</h2>
            <p className="card-subtitle">Unable to process the chart</p>
          </div>
        </div>
        <div className="info-section">
          <p>
            The analysis could not be completed. Please ensure you've uploaded a valid 
            chart image and try again.
          </p>
        </div>
      </div>
    );
  }

  const report = result.report;
  const isManipulated = report.is_manipulated;
  const confidence = report.overall_confidence || 0;
  const confidencePercent = (confidence * 100).toFixed(1);

  // Determine confidence level for styling
  const getConfidenceLevel = () => {
    if (confidence >= 0.8) return "high";
    if (confidence >= 0.5) return "medium";
    return "low";
  };

  const confidenceLevel = getConfidenceLevel();

  return (
    <div className="card animate-fadeIn">
      <div className="card-header">
        <div className={`card-icon ${isManipulated ? 'card-icon--danger' : 'card-icon--success'}`}>
          {isManipulated ? "⚠️" : "✓"}
        </div>
        <div>
          <h2 className="card-title">Analysis Result</h2>
          <p className="card-subtitle">Visual integrity assessment complete</p>
        </div>
      </div>

      {/* Status Banner */}
      <div className={`status-banner ${isManipulated ? 'status-banner--manipulated' : 'status-banner--clean'}`}>
        <div className="status-icon">
          {isManipulated ? "⚠️" : "✓"}
        </div>
        <div className="status-content">
          <h3>{isManipulated ? "Manipulation Detected" : "Chart Integrity Verified"}</h3>
          <p>
            {isManipulated 
              ? "This chart may contain visual manipulations that could mislead viewers."
              : "No significant visual manipulations were detected in this chart."
            }
          </p>
        </div>
      </div>

      {/* Confidence Meter */}
      <div className="confidence-section">
        <div className="confidence-header">
          <span className="confidence-label">Detection Confidence</span>
          <span className={`confidence-value confidence-value--${confidenceLevel}`}>
            {confidencePercent}%
          </span>
        </div>
        <div className="confidence-bar">
          <div 
            className={`confidence-fill confidence-fill--${confidenceLevel}`}
            style={{ width: `${confidencePercent}%` }}
          />
        </div>
      </div>

      {/* Explanation Section */}
      {report.explanation && (
        <div className="info-section animate-slideIn" style={{ animationDelay: '0.1s' }}>
          <h4>Explanation</h4>
          <p>{report.explanation}</p>
        </div>
      )}

      {/* Recommendation Section */}
      {report.recommendation && (
        <div className="info-section animate-slideIn" style={{ animationDelay: '0.2s' }}>
          <h4>Recommendation</h4>
          <p>{report.recommendation}</p>
        </div>
      )}

      {/* Warnings Section */}
      {report.warnings && report.warnings.length > 0 && (
        <div className="warnings-section animate-slideIn" style={{ animationDelay: '0.3s' }}>
          <h4 style={{ 
            fontSize: '0.813rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: 'var(--color-warning-600)',
            marginBottom: 'var(--space-3)'
          }}>
            Warnings ({report.warnings.length})
          </h4>
          {report.warnings.map((warning, index) => (
            <div key={index} className="warning-item">
              <div className="warning-icon">!</div>
              <p className="warning-text">{warning}</p>
            </div>
          ))}
        </div>
      )}

      {/* Manipulation Types Detected */}
      {report.manipulation_types && report.manipulation_types.length > 0 && (
        <div className="info-section animate-slideIn" style={{ 
          animationDelay: '0.4s',
          borderLeftColor: 'var(--color-danger-500)' 
        }}>
          <h4>Detected Manipulation Types</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginTop: 'var(--space-3)' }}>
            {report.manipulation_types.map((type, index) => (
              <span 
                key={index}
                style={{
                  display: 'inline-block',
                  padding: 'var(--space-2) var(--space-3)',
                  background: 'var(--color-danger-100)',
                  color: 'var(--color-danger-600)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.813rem',
                  fontWeight: 500
                }}
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultPanel;
