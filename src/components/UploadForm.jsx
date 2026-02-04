// import React, { useState } from "react";
// import { analyzeChart } from "../services/api";

// const UploadForm = ({ onResult, setImagePreview }) => {
//   const [file, setFile] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [chartType, setChartType] = useState("bar");
//   const [loading, setLoading] = useState(false);

//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files[0];
//     setFile(selectedFile);

//     if (selectedFile) {
//       setPreview(URL.createObjectURL(selectedFile));
//       setImagePreview(URL.createObjectURL(selectedFile));
//     }
//   };

//   const handleSubmit = async () => {
//     if (!file) return alert("Please upload an image");

//     setLoading(true);
//     try {
//       const result = await analyzeChart(file, chartType);
//       onResult(result);
//     } catch (err) {
//       alert("Analysis failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="card">
//       <h2>Upload Chart Image</h2>

//       <input type="file" accept="image/*" onChange={handleFileChange} />

//       {preview && (
//         <div className="image-preview">
//           <p><strong>Preview:</strong></p>
//           <img src={preview} alt="Chart preview" />
//         </div>
//       )}

//       <label>Chart Type</label>
//       <select value={chartType} onChange={(e) => setChartType(e.target.value)}>
//         <option value="bar">Bar Chart</option>
//         <option value="line">Line Chart</option>
//         <option value="pie">Pie Chart</option>
//       </select>

//       <button onClick={handleSubmit} disabled={loading}>
//         {loading ? "Analyzing…" : "Analyze Chart"}
//       </button>
//     </div>
//   );
// };

// export default UploadForm;

import React, { useState, useRef } from "react";
import { analyzeChart } from "../services/api";

const UploadForm = ({ 
  onResult, 
  setImagePreview, 
  onAnalysisStart, 
  onReset,
  isAnalyzing 
}) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [chartType, setChartType] = useState("bar");
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (selectedFile) => {
    if (!selectedFile) return;
    
    // Validate file type
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
    if (!validTypes.includes(selectedFile.type)) {
      alert("Please upload a valid image file (PNG, JPG, JPEG)");
      return;
    }

    setFile(selectedFile);
    const previewUrl = URL.createObjectURL(selectedFile);
    setPreview(previewUrl);
    setImagePreview(previewUrl);
    
    // Clear previous results
    onResult(null);
  };

  const handleInputChange = (e) => {
    const selectedFile = e.target.files[0];
    handleFileChange(selectedFile);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      alert("Please upload an image first");
      return;
    }

    onAnalysisStart();
    
    try {
      const result = await analyzeChart(file, chartType);
      onResult(result);
    } catch (err) {
      console.error("Analysis error:", err);
      alert("Analysis failed. Please check your connection and try again.");
      onResult(null);
    }
  };

  const handleClear = () => {
    setFile(null);
    setPreview(null);
    setChartType("bar");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    onReset();
  };

  const getDropzoneClass = () => {
    let className = "upload-dropzone";
    if (dragActive) className += " upload-dropzone--active";
    if (file) className += " upload-dropzone--has-file";
    return className;
  };

  return (
    <div className="card animate-fadeIn">
      <div className="card-header">
        <div className="card-icon card-icon--primary">📤</div>
        <div>
          <h2 className="card-title">Upload Chart</h2>
          <p className="card-subtitle">Supported: PNG, JPG, JPEG</p>
        </div>
      </div>

      {/* Dropzone */}
      <div
        className={getDropzoneClass()}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          onChange={handleInputChange}
        />
        <div className="upload-icon">
          {file ? "✓" : "📊"}
        </div>
        <p className="upload-text">
          {file ? file.name : "Drag & drop your chart image here"}
        </p>
        <p className="upload-hint">
          {file 
            ? `${(file.size / 1024).toFixed(1)} KB` 
            : "or click to browse files"
          }
        </p>
      </div>

      {/* Image Preview */}
      {preview && (
        <div className="upload-preview animate-fadeIn">
          <img src={preview} alt="Chart preview" />
        </div>
      )}

      {/* Chart Type Selection */}
      <div className="form-group">
        <label className="form-label" htmlFor="chartType">
          Chart Type
        </label>
        <select
          id="chartType"
          className="form-select"
          value={chartType}
          onChange={(e) => setChartType(e.target.value)}
        >
          <option value="bar">Bar Chart</option>
          <option value="line">Line Chart</option>
          <option value="pie">Pie Chart</option>
        </select>
      </div>

      {/* Action Buttons */}
      <button
        className={`btn btn-primary ${isAnalyzing ? 'btn-loading' : ''}`}
        onClick={handleSubmit}
        disabled={!file || isAnalyzing}
      >
        {isAnalyzing ? "Analyzing" : "Analyze Chart"}
      </button>

      {file && !isAnalyzing && (
        <button
          className="btn"
          onClick={handleClear}
          style={{
            width: '100%',
            marginTop: 'var(--space-3)',
            background: 'var(--color-primary-100)',
            color: 'var(--color-primary-600)'
          }}
        >
          Clear & Reset
        </button>
      )}
    </div>
  );
};

export default UploadForm;
