import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { FiCheckCircle, FiAlertTriangle, FiXCircle } from 'react-icons/fi';

function getScoreColor(score) {
  if (score >= 75) return '#10b981';
  if (score >= 50) return '#f59e0b';
  return '#ef4444';
}

function getScoreLabel(score) {
  if (score >= 75) return { text: 'Great', icon: <FiCheckCircle />, desc: 'Your resume is well-optimized for ATS' };
  if (score >= 50) return { text: 'Needs Work', icon: <FiAlertTriangle />, desc: 'Some improvements needed for better ATS compatibility' };
  return { text: 'Poor', icon: <FiXCircle />, desc: 'Significant improvements needed' };
}

export default function ATSScoreCard({ result }) {
  const { atsScore, scoreBreakdown, wordCount } = result;
  const color = getScoreColor(atsScore);
  const label = getScoreLabel(atsScore);

  const breakdownItems = [
    { label: 'Sections', score: scoreBreakdown.sections, max: 30 },
    { label: 'Keywords', score: scoreBreakdown.keywords, max: 25 },
    { label: 'Formatting', score: scoreBreakdown.formatting, max: 25 },
    { label: 'Content', score: scoreBreakdown.content, max: 20 },
  ];

  return (
    <div className="ats-score-card">
      <h2>ATS Compatibility Score</h2>
      <div className="score-main">
        <div className="score-circle">
          <CircularProgressbar
            value={atsScore}
            text={`${atsScore}%`}
            styles={buildStyles({
              textSize: '22px',
              pathColor: color,
              textColor: color,
              trailColor: '#1e293b',
              pathTransitionDuration: 1.5,
            })}
          />
        </div>
        <div className="score-info">
          <div className="score-label" style={{ color }}>{label.icon} {label.text}</div>
          <p>{label.desc}</p>
          <div className="word-count">{wordCount} words detected</div>
        </div>
      </div>
      <div className="score-breakdown">
        <h3>Score Breakdown</h3>
        {breakdownItems.map(item => (
          <div key={item.label} className="breakdown-item">
            <div className="breakdown-header">
              <span>{item.label}</span>
              <span>{item.score}/{item.max}</span>
            </div>
            <div className="breakdown-bar">
              <div className="breakdown-fill" style={{ width: `${(item.score / item.max) * 100}%`, background: getScoreColor((item.score / item.max) * 100) }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
