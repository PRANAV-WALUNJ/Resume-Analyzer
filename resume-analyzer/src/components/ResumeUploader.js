import React, { useCallback, useState } from 'react';
import { FiUploadCloud, FiFile, FiX } from 'react-icons/fi';

export default function ResumeUploader({ onFileSelect, isAnalyzing }) {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);

  const handleFile = useCallback((f) => {
    if (f && (f.type === 'application/pdf' || f.type === 'text/plain')) {
      setFile(f);
      onFileSelect(f);
    } else {
      alert('Please upload a PDF or TXT file');
    }
  }, [onFileSelect]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  }, [handleFile]);

  const clearFile = () => { setFile(null); };

  return (
    <div className="uploader-section">
      <div className="uploader-text">
        <h1>Analyze Your Resume <span className="gradient-text">Instantly</span></h1>
        <p>Upload your resume and get an instant ATS compatibility score, find loopholes, discover strengths, and get actionable improvement suggestions.</p>
      </div>
      <div
        className={`drop-zone ${dragOver ? 'drag-over' : ''} ${file ? 'has-file' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !file && document.getElementById('file-input').click()}
      >
        <input id="file-input" type="file" accept=".pdf,.txt" hidden onChange={(e) => handleFile(e.target.files[0])} />
        {isAnalyzing ? (
          <div className="analyzing-state">
            <div className="spinner" />
            <p>Analyzing your resume...</p>
          </div>
        ) : file ? (
          <div className="file-info">
            <FiFile size={32} />
            <span>{file.name}</span>
            <small>{(file.size / 1024).toFixed(1)} KB</small>
            <button className="clear-btn" onClick={(e) => { e.stopPropagation(); clearFile(); }}><FiX /></button>
          </div>
        ) : (
          <>
            <FiUploadCloud size={48} className="upload-icon" />
            <p><strong>Drag & drop</strong> your resume here</p>
            <span className="or-text">or click to browse</span>
            <small>Supports PDF, TXT files</small>
          </>
        )}
      </div>
    </div>
  );
}
