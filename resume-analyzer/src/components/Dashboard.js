import React from 'react';
import { FiZap, FiTarget, FiAlertTriangle, FiTrendingUp, FiFileText, FiUsers, FiCheckCircle, FiArrowRight } from 'react-icons/fi';

const FEATURES = [
  { icon: <FiZap />, title: 'ATS Score Check', desc: 'Get instant ATS compatibility score with detailed breakdown', color: '#6366f1' },
  { icon: <FiAlertTriangle />, title: 'Find Loopholes', desc: 'Detect weak points, missing sections, and formatting issues', color: '#ef4444' },
  { icon: <FiTrendingUp />, title: 'Smart Suggestions', desc: 'Get prioritized, actionable improvement recommendations', color: '#10b981' },
  { icon: <FiTarget />, title: 'Keyword Analysis', desc: 'Check if your resume has the right technical keywords', color: '#f59e0b' },
  { icon: <FiFileText />, title: 'Resume Builder', desc: 'Build a professional resume step-by-step with live preview', color: '#8b5cf6' },
  { icon: <FiUsers />, title: 'Interview Prep', desc: 'Practice common interview questions for your target role', color: '#ec4899' },
];

const STATS = [
  { value: '50+', label: 'Resume Checks' },
  { value: '85%', label: 'Avg Score Improvement' },
  { value: '30+', label: 'Keywords Tracked' },
  { value: '6', label: 'Analysis Categories' },
];

export default function Dashboard({ setActiveTab }) {
  return (
    <div className="dashboard">
      <section className="hero">
        <div className="hero-badge">🚀 AI-Powered Resume Analysis</div>
        <h1>Build a Resume That <span className="gradient-text">Gets You Hired</span></h1>
        <p>Upload your resume for instant ATS scoring, loophole detection, keyword analysis, and smart improvement suggestions. Built for MCA students & tech professionals.</p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => setActiveTab('analyzer')}><FiZap /> Analyze Resume <FiArrowRight /></button>
          <button className="btn-secondary" onClick={() => setActiveTab('builder')}>Build Resume</button>
        </div>
      </section>

      <section className="stats-bar">
        {STATS.map((s, i) => (
          <div key={i} className="stat-item">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      <section className="features-section">
        <h2>Everything You Need for a <span className="gradient-text">Perfect Resume</span></h2>
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div key={i} className="feature-card" style={{ '--accent': f.color }}>
              <div className="feature-icon" style={{ background: f.color }}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="how-it-works">
        <h2>How It <span className="gradient-text">Works</span></h2>
        <div className="steps-grid">
          {[
            { step: '01', title: 'Upload Resume', desc: 'Drag & drop your PDF or TXT resume file' },
            { step: '02', title: 'AI Analysis', desc: 'Our engine scans for ATS compatibility, keywords & issues' },
            { step: '03', title: 'Get Results', desc: 'View detailed score, strengths, loopholes & suggestions' },
            { step: '04', title: 'Improve & Recheck', desc: 'Apply fixes and re-upload to track your improvement' },
          ].map((s, i) => (
            <div key={i} className="step-card">
              <div className="step-number">{s.step}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-card">
          <FiCheckCircle size={32} />
          <h2>Ready to Improve Your Resume?</h2>
          <p>Start analyzing now — it's free, instant, and runs entirely in your browser.</p>
          <button className="btn-primary" onClick={() => setActiveTab('analyzer')}><FiZap /> Start Analyzing</button>
        </div>
      </section>
    </div>
  );
}
