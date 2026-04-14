import React, { useState } from 'react';
import { FiSearch, FiCheckCircle, FiXCircle, FiTrendingUp, FiTarget } from 'react-icons/fi';

const JOB_TEMPLATES = [
  { id: 'frontend', title: 'Frontend Developer', skills: ['html', 'css', 'javascript', 'react', 'typescript', 'git', 'responsive design', 'rest api', 'testing', 'webpack', 'tailwind', 'redux', 'next.js', 'figma'] },
  { id: 'backend', title: 'Backend Developer', skills: ['node.js', 'python', 'java', 'sql', 'rest api', 'mongodb', 'postgresql', 'docker', 'git', 'aws', 'redis', 'microservices', 'linux', 'ci/cd'] },
  { id: 'fullstack', title: 'Full Stack Developer', skills: ['html', 'css', 'javascript', 'react', 'node.js', 'sql', 'mongodb', 'git', 'rest api', 'docker', 'aws', 'typescript', 'python', 'agile'] },
  { id: 'data', title: 'Data Analyst / ML', skills: ['python', 'sql', 'pandas', 'numpy', 'machine learning', 'tensorflow', 'data visualization', 'statistics', 'excel', 'tableau', 'r', 'jupyter', 'scikit-learn', 'deep learning'] },
  { id: 'devops', title: 'DevOps Engineer', skills: ['docker', 'kubernetes', 'aws', 'linux', 'ci/cd', 'terraform', 'jenkins', 'git', 'python', 'monitoring', 'ansible', 'networking', 'bash', 'security'] },
  { id: 'mobile', title: 'Mobile Developer', skills: ['react native', 'flutter', 'java', 'kotlin', 'swift', 'firebase', 'rest api', 'git', 'ui/ux', 'sqlite', 'redux', 'typescript', 'app store', 'testing'] },
];

export default function SkillGap() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [userSkills, setUserSkills] = useState('');
  const [result, setResult] = useState(null);

  const analyze = () => {
    if (!selectedJob || !userSkills.trim()) return;
    const job = JOB_TEMPLATES.find(j => j.id === selectedJob);
    const skills = userSkills.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    const matched = job.skills.filter(s => skills.some(us => us.includes(s) || s.includes(us)));
    const missing = job.skills.filter(s => !skills.some(us => us.includes(s) || s.includes(us)));
    const extra = skills.filter(s => !job.skills.some(js => s.includes(js) || js.includes(s)));
    const matchPercent = Math.round((matched.length / job.skills.length) * 100);
    setResult({ matched, missing, extra, matchPercent, jobTitle: job.title });
  };

  return (
    <div className="skillgap-page">
      <div className="tips-header">
        <h1>Skill Gap <span className="gradient-text">Analyzer</span></h1>
        <p>Compare your skills against job requirements and find what you need to learn</p>
      </div>

      <div className="skillgap-form">
        <div className="form-section">
          <h3><FiTarget /> Select Target Role</h3>
          <div className="job-grid">
            {JOB_TEMPLATES.map(job => (
              <button key={job.id} className={`job-card ${selectedJob === job.id ? 'active' : ''}`} onClick={() => setSelectedJob(job.id)}>
                <span className="job-title">{job.title}</span>
                <span className="job-count">{job.skills.length} skills tracked</span>
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <h3><FiSearch /> Enter Your Skills</h3>
          <p className="form-hint">Enter your skills separated by commas</p>
          <textarea className="skill-input" value={userSkills} onChange={e => setUserSkills(e.target.value)} placeholder="e.g., JavaScript, React, Node.js, Python, SQL, Git, Docker, AWS..." rows={3} />
          <button className="btn-primary analyze-btn" onClick={analyze} disabled={!selectedJob || !userSkills.trim()}>
            <FiTrendingUp /> Analyze Skill Gap
          </button>
        </div>
      </div>

      {result && (
        <div className="skillgap-results">
          <div className="match-score-card">
            <div className="match-circle" style={{ '--pct': `${result.matchPercent}%`, '--color': result.matchPercent >= 70 ? '#10b981' : result.matchPercent >= 40 ? '#f59e0b' : '#ef4444' }}>
              <span className="match-value">{result.matchPercent}%</span>
            </div>
            <div>
              <h3>Skill Match for {result.jobTitle}</h3>
              <p>{result.matched.length} of {result.matched.length + result.missing.length} required skills matched</p>
            </div>
          </div>

          <div className="skillgap-grid">
            <div className="sg-card matched">
              <h4><FiCheckCircle className="icon-green" /> Skills You Have ({result.matched.length})</h4>
              <div className="sg-tags">{result.matched.map(s => <span key={s} className="sg-tag green">{s}</span>)}</div>
            </div>
            <div className="sg-card missing">
              <h4><FiXCircle className="icon-red" /> Skills to Learn ({result.missing.length})</h4>
              <div className="sg-tags">{result.missing.map(s => <span key={s} className="sg-tag red">{s}</span>)}</div>
              {result.missing.length > 0 && (
                <div className="learning-tip">
                  💡 Focus on learning the top 3-5 missing skills first. Add them to your resume as you learn them.
                </div>
              )}
            </div>
            {result.extra.length > 0 && (
              <div className="sg-card extra">
                <h4><FiTrendingUp className="icon-blue" /> Bonus Skills ({result.extra.length})</h4>
                <p className="sg-note">These skills aren't required but add value to your profile</p>
                <div className="sg-tags">{result.extra.map(s => <span key={s} className="sg-tag blue">{s}</span>)}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
