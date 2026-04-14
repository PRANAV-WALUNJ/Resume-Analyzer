import React, { useState } from 'react';
import { FiCheckCircle, FiAlertTriangle, FiArrowUp, FiTag, FiLayers, FiAlertOctagon, FiAlertCircle, FiBookOpen, FiEdit } from 'react-icons/fi';

const TABS = [
  { id: 'issues', label: 'Issues', icon: <FiAlertCircle /> },
  { id: 'strengths', label: 'Strengths', icon: <FiCheckCircle /> },
  { id: 'weaknesses', label: 'Loopholes', icon: <FiAlertOctagon /> },
  { id: 'suggestions', label: 'Improvements', icon: <FiArrowUp /> },
  { id: 'keywords', label: 'Keywords', icon: <FiTag /> },
  { id: 'readability', label: 'Readability', icon: <FiBookOpen /> },
  { id: 'grammar', label: 'Grammar', icon: <FiEdit /> },
  { id: 'sections', label: 'Sections', icon: <FiLayers /> },
];

export default function AnalysisResults({ result }) {
  const [tab, setTab] = useState('issues');

  return (
    <div className="analysis-results">
      <div className="results-tabs">
        {TABS.map(t => (
          <button key={t.id} className={`result-tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
            {t.icon} {t.label}
            {t.id === 'issues' && result.issues.length > 0 && <span className="badge red">{result.issues.length}</span>}
            {t.id === 'weaknesses' && result.weaknesses.length > 0 && <span className="badge red">{result.weaknesses.length}</span>}
            {t.id === 'strengths' && <span className="badge green">{result.strengths.length}</span>}
            {t.id === 'grammar' && result.grammarIssues.length > 0 && <span className="badge red">{result.grammarIssues.length}</span>}
          </button>
        ))}
      </div>
      <div className="results-content">
        {tab === 'issues' && <IssuesPanel items={result.issues} />}
        {tab === 'strengths' && <StrengthsPanel items={result.strengths} />}
        {tab === 'weaknesses' && <WeaknessesPanel items={result.weaknesses} />}
        {tab === 'suggestions' && <SuggestionsPanel items={result.suggestions} />}
        {tab === 'keywords' && <KeywordsPanel data={result.keywords} />}
        {tab === 'readability' && <ReadabilityPanel data={result.readability} wordCount={result.wordCount} sentenceCount={result.sentenceCount} />}
        {tab === 'grammar' && <GrammarPanel items={result.grammarIssues} />}
        {tab === 'sections' && <SectionsPanel data={result.sections} />}
      </div>
    </div>
  );
}

function IssuesPanel({ items }) {
  const grouped = {};
  items.forEach(item => {
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(item);
  });

  return (
    <div className="panel">
      <h3><FiAlertCircle className="icon-red" /> Detailed Issues Found ({items.length})</h3>
      {items.length === 0 ? <p className="empty">No issues found! Your resume looks great.</p> :
        Object.entries(grouped).map(([category, catItems]) => (
          <div key={category} className="issue-group">
            <div className="issue-group-header">{category}</div>
            <div className="card-list">
              {catItems.map((item, i) => (
                <div key={i} className={`result-card issue-card ${item.severity}`}>
                  <div className="card-header">
                    <h4>{item.title}</h4>
                    <span className={`severity-badge ${item.severity}`}>{item.severity}</span>
                  </div>
                  <p>{item.description}</p>
                  <div className="issue-fix">
                    <span className="fix-label">💡 Fix:</span> {item.fix}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      }
    </div>
  );
}

function StrengthsPanel({ items }) {
  return (
    <div className="panel">
      <h3><FiCheckCircle className="icon-green" /> What's Good in Your Resume</h3>
      {items.length === 0 ? <p className="empty">No notable strengths detected yet.</p> :
        <div className="card-list">
          {items.map((item, i) => (
            <div key={i} className="result-card good">
              <h4><span className="strength-icon">{item.icon}</span> {item.title}</h4>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      }
    </div>
  );
}

function WeaknessesPanel({ items }) {
  return (
    <div className="panel">
      <h3><FiAlertOctagon className="icon-red" /> Loopholes & Issues Found</h3>
      {items.length === 0 ? <p className="empty">No major issues found. Great job!</p> :
        <div className="card-list">
          {items.map((item, i) => (
            <div key={i} className={`result-card ${item.severity}`}>
              <div className="card-header">
                <h4>{item.title}</h4>
                <span className={`severity-badge ${item.severity}`}>{item.severity}</span>
              </div>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      }
    </div>
  );
}

function SuggestionsPanel({ items }) {
  return (
    <div className="panel">
      <h3><FiArrowUp className="icon-blue" /> Improvement Suggestions</h3>
      <div className="card-list">
        {items.map((item, i) => (
          <div key={i} className={`result-card suggestion ${item.priority}`}>
            <div className="card-header">
              <span className="suggestion-category">{item.category}</span>
              <span className={`priority-badge ${item.priority}`}>{item.priority} priority</span>
            </div>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function KeywordsPanel({ data }) {
  return (
    <div className="panel">
      <h3><FiTag className="icon-purple" /> Technical Keywords Analysis</h3>
      <div className="keywords-grid">
        {Object.entries(data.categories).map(([category, info]) => (
          <div key={category} className="keyword-category">
            <h4>{category.charAt(0).toUpperCase() + category.slice(1)}</h4>
            <div className="keyword-stats">
              <span className="found">{info.found.length} found</span> / {info.total} tracked
            </div>
            <div className="keyword-tags">
              {info.found.map(k => <span key={k} className="tag found">{k}</span>)}
            </div>
            {info.found.length === 0 && <p className="empty-small">No keywords detected</p>}
          </div>
        ))}
      </div>
      <div className="total-keywords">Total Technical Keywords Found: <strong>{data.totalFound}</strong></div>
    </div>
  );
}

function ReadabilityPanel({ data, wordCount, sentenceCount }) {
  return (
    <div className="panel">
      <h3><FiBookOpen className="icon-blue" /> Readability Analysis</h3>
      <div className="readability-grid">
        <div className="readability-score-card">
          <div className="readability-circle" style={{ '--color': data.color }}>
            <span className="readability-value">{data.score}</span>
            <span className="readability-max">/100</span>
          </div>
          <div className="readability-label" style={{ color: data.color }}>{data.level}</div>
          <p>Flesch Reading Ease Score</p>
        </div>
        <div className="readability-stats">
          {[
            { label: 'Total Words', value: wordCount, ideal: '300-700' },
            { label: 'Total Sentences', value: sentenceCount, ideal: '20-50' },
            { label: 'Avg Words/Sentence', value: data.avgWordsPerSentence, ideal: '10-20' },
            { label: 'Avg Syllables/Word', value: data.avgSyllablesPerWord, ideal: '1.2-1.8' },
          ].map((stat, i) => (
            <div key={i} className="readability-stat">
              <div className="stat-row">
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
              <small>Ideal: {stat.ideal}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="readability-tip">
        💡 Recruiters spend 6-7 seconds scanning a resume. Keep sentences short, use bullet points, and avoid jargon.
      </div>
    </div>
  );
}

function GrammarPanel({ items }) {
  return (
    <div className="panel">
      <h3><FiEdit className="icon-purple" /> Grammar & Style Check</h3>
      {items.length === 0 ? <p className="empty">No grammar or style issues detected!</p> :
        <div className="card-list">
          {items.map((item, i) => (
            <div key={i} className={`result-card ${item.severity}`}>
              <div className="card-header">
                <h4>{item.message}</h4>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span className="badge red">{item.count}×</span>
                  <span className={`severity-badge ${item.severity}`}>{item.severity}</span>
                </div>
              </div>
              <div className="issue-fix"><span className="fix-label">💡 Fix:</span> {item.fix}</div>
            </div>
          ))}
        </div>
      }
    </div>
  );
}

function SectionsPanel({ data }) {
  return (
    <div className="panel">
      <h3><FiLayers className="icon-orange" /> Resume Sections Check</h3>
      <div className="sections-grid">
        <div className="section-group">
          <h4>✅ Sections Found ({data.found.length})</h4>
          {data.found.map(s => <div key={s} className="section-item found"><FiCheckCircle /> {s}</div>)}
        </div>
        <div className="section-group">
          <h4>❌ Missing Sections ({data.missing.length})</h4>
          {data.missing.length === 0 ? <p className="empty-small">All sections present!</p> :
            data.missing.map(s => <div key={s} className="section-item missing"><FiAlertTriangle /> {s}</div>)}
        </div>
      </div>
    </div>
  );
}
