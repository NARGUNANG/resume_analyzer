import { useEffect, useRef, useState } from "react";
import "./App.css";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" />
      <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10l-7-7Z" />
      <path d="M13 3v7h7M8 15h8M8 18h6" />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 16V4m0 0L7 9m5-5 5 5" />
      <path d="M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
    </svg>
  );
}

function formatFileSize(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function App() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [analysisError, setAnalysisError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef(null);
  const loadingTimerRef = useRef(null);

  useEffect(() => {
    return () => window.clearTimeout(loadingTimerRef.current);
  }, []);

  function selectResume(file) {
    if (!file) return;

    const hasPdfExtension = file.name.toLowerCase().endsWith(".pdf");
    const hasPdfType = file.type === "application/pdf";

    if (!hasPdfExtension || (file.type && !hasPdfType)) {
      setUploadError("Please choose a PDF file.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setUploadError("Your PDF must be 5 MB or smaller.");
      return;
    }

    setResume(file);
    setUploadError("");
    setAnalysisError("");
  }

  function handleFileChange(event) {
    selectResume(event.target.files[0]);
    event.target.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    selectResume(event.dataTransfer.files[0]);
  }

  function removeResume() {
    setResume(null);
    setUploadError("");
    setAnalysisError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!resume || !jobDescription.trim() || isAnalyzing) return;

    window.clearTimeout(loadingTimerRef.current);
    setAnalysisError("");
    setIsAnalyzing(true);

    // This frontend-only placeholder is replaced when the analysis API is ready.
    loadingTimerRef.current = window.setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisError(
        "Resume analysis is not connected yet. Your files have not been sent anywhere.",
      );
    }, 900);
  }

  const canAnalyze = Boolean(resume && jobDescription.trim()) && !isAnalyzing;

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="ResumeIQ home">
          <span className="brand-mark">
            <SparkleIcon />
          </span>
          <span>Resume<span className="brand-accent">IQ</span></span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          <a className="nav-link" href="#analyzer">Resume analyzer</a>
          <span className="nav-divider" aria-hidden="true" />
          <span className="nav-note"><span className="status-dot" /> Your next role starts here</span>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-heading">
          <div className="eyebrow"><SparkleIcon /> YOUR CAREER, IN FOCUS</div>
          <h1 id="hero-heading">Build a Stronger<br className="desktop-break" /> Resume with <span>AI</span></h1>
          <p className="hero-copy">
            See how your experience lines up with the role. Get ready to put your best application forward.
          </p>
        </section>

        <section className="analyzer-card" id="analyzer" aria-labelledby="analyzer-heading">
          <div className="card-heading">
            <div className="step-badge">01</div>
            <div>
              <p className="section-kicker">LET&apos;S GET STARTED</p>
              <h2 id="analyzer-heading">Add your details</h2>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-section">
              <div className="field-heading">
                <label htmlFor="resume-upload">Your resume</label>
                <span className="field-hint">PDF only · Up to 5 MB</span>
              </div>
              <input
                ref={fileInputRef}
                className="visually-hidden"
                id="resume-upload"
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                aria-describedby={uploadError ? "upload-error" : "upload-help"}
              />
              {resume ? (
                <div className="selected-file">
                  <span className="file-icon"><FileIcon /></span>
                  <span className="file-details">
                    <span className="file-name">{resume.name}</span>
                    <span className="file-size">{formatFileSize(resume.size)} · Ready to upload</span>
                  </span>
                  <button
                    className="remove-file"
                    type="button"
                    onClick={removeResume}
                    aria-label={`Remove ${resume.name}`}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div
                  className={`upload-zone${isDragging ? " is-dragging" : ""}`}
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label="Choose a PDF resume or drop it here"
                >
                  <span className="upload-icon"><UploadIcon /></span>
                  <span className="upload-title">Drop your resume here</span>
                  <span className="upload-subtitle">or <span className="browse-link">browse files</span> from your device</span>
                  <span className="upload-format" id="upload-help">PDF format · Maximum file size 5 MB</span>
                </div>
              )}
              {uploadError && <p className="form-error" id="upload-error" role="alert">{uploadError}</p>}
            </div>

            <div className="form-section description-section">
              <div className="field-heading">
                <label htmlFor="job-description">Job description</label>
                <span className="field-hint">Paste the full description for a better comparison</span>
              </div>
              <textarea
                id="job-description"
                value={jobDescription}
                onChange={(event) => {
                  setJobDescription(event.target.value);
                  setAnalysisError("");
                }}
                placeholder="Paste the job description here — include the responsibilities, requirements, and skills..."
                rows={7}
              />
              <div className="textarea-footer">
                <span>Include the role requirements and skills</span>
                <span>{jobDescription.length} characters</span>
              </div>
            </div>

            <div className="submit-area">
              <button className="analyze-button" type="submit" disabled={!canAnalyze}>
                {isAnalyzing ? (
                  <>
                    <span className="loading-spinner" aria-hidden="true" />
                    Getting things ready...
                  </>
                ) : (
                  <>
                    <SparkleIcon />
                    Analyze my resume
                    <span className="button-arrow" aria-hidden="true">→</span>
                  </>
                )}
              </button>
              <p className="privacy-note">Your resume stays in this browser until analysis is connected.</p>
            </div>
          </form>

          {analysisError && (
            <div className="analysis-message" role="alert">
              <span className="message-icon">!</span>
              <p>{analysisError}</p>
            </div>
          )}
        </section>

        <p className="page-footnote"><span>✦</span> Thoughtful tools for your next big step.</p>
      </main>
    </div>
  );
}

export default App;
