import React, { useCallback, useRef, useState } from "react";
import "./UploadZone.css";

const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/jpg"];
const MAX_SIZE_MB = 10;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

export default function UploadZone({ onFileSelect, file, preview }) {
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const validate = (f) => {
    if (!ACCEPTED_TYPES.includes(f.type)) {
      setError("Only PNG, JPG, and JPEG files are accepted.");
      return false;
    }
    if (f.size > MAX_SIZE_BYTES) {
      setError(`File size exceeds ${MAX_SIZE_MB}MB limit.`);
      return false;
    }
    setError("");
    return true;
  };

  const handleFile = useCallback((f) => {
    if (validate(f)) onFileSelect(f);
  }, [onFileSelect]);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const onDragOver = (e) => { e.preventDefault(); setDragOver(true); };
  const onDragLeave = () => setDragOver(false);
  const onInputChange = (e) => { const f = e.target.files[0]; if (f) handleFile(f); };
  const onClear = () => { onFileSelect(null); setError(""); if (inputRef.current) inputRef.current.value = ""; };

  return (
    <div className="upload-zone-wrapper">
      <div
        className={`upload-zone ${dragOver ? "drag-over" : ""} ${preview ? "has-preview" : ""}`}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onClick={() => !preview && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && !preview && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".png,.jpg,.jpeg,image/png,image/jpeg"
          onChange={onInputChange}
          className="upload-input"
          aria-label="Upload chart image"
        />

        {preview ? (
          <div className="preview-container">
            <img src={preview} alt="Uploaded chart preview" className="preview-image" />
            <div className="preview-overlay">
              <span className="preview-filename">{file?.name}</span>
              <span className="preview-size">{(file?.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>
          </div>
        ) : (
          <div className="upload-idle">
            <div className="upload-icon-wrap">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
            </div>
            <p className="upload-heading">Drop your chart here</p>
            <p className="upload-subtext">or <span className="upload-browse">browse files</span></p>
            <p className="upload-hint">PNG, JPG, JPEG — max {MAX_SIZE_MB}MB</p>
          </div>
        )}
      </div>

      {error && (
        <div className="upload-error">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </div>
      )}

      {preview && (
        <button className="clear-btn" onClick={onClear} type="button">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
          Clear image
        </button>
      )}
    </div>
  );
}
