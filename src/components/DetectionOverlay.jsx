import React from "react";

const DetectionOverlay = ({ image, detections }) => {
  if (!image || !detections) return null;

  // Extract detection data with safe defaults
  const dataElements = detections.data_elements || {};
  const axes = detections.axes || {};
  
  const stats = [
    {
      icon: "📊",
      label: "Bars",
      value: dataElements.bars ?? "N/A",
      color: "var(--color-accent-500)"
    },
    {
      icon: "📈",
      label: "Lines",
      value: dataElements.lines ?? "N/A",
      color: "var(--color-success-500)"
    },
    {
      icon: "🥧",
      label: "Pie Slices",
      value: dataElements.pie_slices ?? "N/A",
      color: "var(--color-warning-500)"
    },
    {
      icon: "↔️",
      label: "X-Axis",
      value: axes.x_axis ? "Detected" : "Not Found",
      color: "var(--color-primary-500)"
    },
    {
      icon: "↕️",
      label: "Y-Axis",
      value: axes.y_axis ? "Detected" : "Not Found",
      color: "var(--color-primary-500)"
    }
  ];

  // Filter out N/A values for cleaner display
  const activeStats = stats.filter(stat => 
    stat.value !== "N/A" && stat.value !== 0
  );

  return (
    <div className="card detection-card animate-fadeIn">
      <div className="card-header">
        <div className="card-icon card-icon--primary">🔍</div>
        <div>
          <h2 className="card-title">Detected Elements</h2>
          <p className="card-subtitle">Chart component analysis</p>
        </div>
      </div>

      {/* Chart Image Display */}
      <div className="detection-image-container">
        <img 
          src={image} 
          alt="Analyzed chart" 
          className="detection-image"
        />
      </div>

      {/* Detection Statistics */}
      <div className="detection-stats">
        {activeStats.length > 0 ? (
          activeStats.map((stat, index) => (
            <div 
              key={index} 
              className="stat-item animate-slideIn"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div 
                className="stat-icon"
                style={{ color: stat.color }}
              >
                {stat.icon}
              </div>
              <div className="stat-info">
                <span className="stat-label">{stat.label}</span>
                <span className="stat-value">{stat.value}</span>
              </div>
            </div>
          ))
        ) : (
          <div style={{ 
            gridColumn: '1 / -1', 
            textAlign: 'center',
            padding: 'var(--space-4)',
            color: 'var(--color-primary-500)'
          }}>
            <p>No specific chart elements detected</p>
          </div>
        )}
      </div>

      {/* Additional Detection Info */}
      {detections.text_elements && (
        <div className="info-section" style={{ marginTop: 'var(--space-5)' }}>
          <h4>Text Elements</h4>
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: 'var(--space-2)',
            marginTop: 'var(--space-3)' 
          }}>
            {detections.text_elements.title && (
              <span style={{
                padding: 'var(--space-2) var(--space-3)',
                background: 'var(--color-primary-100)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.813rem'
              }}>
                Title: {detections.text_elements.title}
              </span>
            )}
            {detections.text_elements.labels && (
              <span style={{
                padding: 'var(--space-2) var(--space-3)',
                background: 'var(--color-primary-100)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.813rem'
              }}>
                Labels: {detections.text_elements.labels.length} found
              </span>
            )}
          </div>
        </div>
      )}

      {/* Axis Range Information */}
      {(detections.axis_range || axes.y_min !== undefined) && (
        <div className="info-section" style={{ marginTop: 'var(--space-4)' }}>
          <h4>Axis Analysis</h4>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: 'var(--space-3)',
            marginTop: 'var(--space-3)'
          }}>
            {axes.y_min !== undefined && (
              <div style={{
                padding: 'var(--space-3)',
                background: 'var(--color-primary-50)',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-primary-500)' }}>Y-Axis Min</div>
                <div style={{ fontSize: '1rem', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                  {axes.y_min}
                </div>
              </div>
            )}
            {axes.y_max !== undefined && (
              <div style={{
                padding: 'var(--space-3)',
                background: 'var(--color-primary-50)',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-primary-500)' }}>Y-Axis Max</div>
                <div style={{ fontSize: '1rem', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                  {axes.y_max}
                </div>
              </div>
            )}
            {axes.starts_at_zero !== undefined && (
              <div style={{
                padding: 'var(--space-3)',
                background: axes.starts_at_zero ? 'var(--color-success-50)' : 'var(--color-warning-50)',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-primary-500)' }}>Starts at Zero</div>
                <div style={{ 
                  fontSize: '1rem', 
                  fontWeight: 600,
                  color: axes.starts_at_zero ? 'var(--color-success-600)' : 'var(--color-warning-600)'
                }}>
                  {axes.starts_at_zero ? "Yes" : "No"}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DetectionOverlay;
