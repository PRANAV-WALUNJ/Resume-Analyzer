import React, { useState } from 'react';
import { FiDownload, FiEye, FiX } from 'react-icons/fi';

const TEMPLATES = [
  {
    id: 'classic',
    name: 'Classic Professional',
    desc: 'Clean, traditional layout perfect for corporate roles',
    color: '#1e293b',
    tags: ['ATS-Friendly', 'Corporate'],
    preview: { font: 'Georgia, serif', accent: '#1e3a5f', layout: 'single' },
  },
  {
    id: 'modern',
    name: 'Modern Minimal',
    desc: 'Sleek design with subtle accents for tech roles',
    color: '#6366f1',
    tags: ['ATS-Friendly', 'Tech'],
    preview: { font: 'Inter, sans-serif', accent: '#6366f1', layout: 'single' },
  },
  {
    id: 'bold',
    name: 'Bold Impact',
    desc: 'Strong headings and clear sections for maximum impact',
    color: '#ef4444',
    tags: ['ATS-Friendly', 'Standout'],
    preview: { font: 'Arial, sans-serif', accent: '#dc2626', layout: 'single' },
  },
  {
    id: 'elegant',
    name: 'Elegant',
    desc: 'Sophisticated design with refined typography',
    color: '#10b981',
    tags: ['ATS-Friendly', 'Professional'],
    preview: { font: 'Cambria, serif', accent: '#047857', layout: 'single' },
  },
  {
    id: 'developer',
    name: 'Developer Focus',
    desc: 'Optimized for showcasing technical skills and projects',
    color: '#8b5cf6',
    tags: ['ATS-Friendly', 'Developer'],
    preview: { font: 'Consolas, monospace', accent: '#7c3aed', layout: 'single' },
  },
  {
    id: 'fresher',
    name: 'Fresher / Graduate',
    desc: 'Perfect for MCA freshers with focus on education and projects',
    color: '#f59e0b',
    tags: ['ATS-Friendly', 'Fresher'],
    preview: { font: 'Calibri, sans-serif', accent: '#d97706', layout: 'single' },
  },
];

function TemplatePreview({ template, onClose }) {
  const { accent, font } = template.preview;
  return (
    <div className="template-modal-overlay" onClick={onClose}>
      <div className="template-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><FiX /></button>
        <h3>{template.name} — Preview</h3>
        <div className="template-preview-full" style={{ fontFamily: font }}>
          <div style={{ borderBottom: `3px solid ${accent}`, paddingBottom: 12, marginBottom: 16 }}>
            <h1 style={{ fontSize: 22, margin: 0, color: accent }}>PRANAV WALUNJ</h1>
            <p style={{ fontSize: 11, color: '#666', margin: '4px 0 0' }}>pranav@email.com • +91 98765 43210 • Mumbai, India • linkedin.com/in/pranavwalunj • github.com/pranavwalunj</p>
          </div>
          <h2 style={{ fontSize: 13, color: accent, borderBottom: `1px solid ${accent}`, paddingBottom: 3, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Professional Summary</h2>
          <p style={{ fontSize: 11, color: '#444', marginBottom: 12 }}>MCA graduate with strong skills in full-stack web development. Experienced in React, Node.js, and cloud technologies. Passionate about building scalable applications.</p>
          <h2 style={{ fontSize: 13, color: accent, borderBottom: `1px solid ${accent}`, paddingBottom: 3, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Education</h2>
          <div style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 'bold' }}><span>Master of Computer Applications (MCA)</span><span>2022 - 2024</span></div>
            <div style={{ fontSize: 11, color: '#666' }}>Mumbai University | CGPA: 8.5</div>
          </div>
          <h2 style={{ fontSize: 13, color: accent, borderBottom: `1px solid ${accent}`, paddingBottom: 3, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Experience</h2>
          <div style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 'bold' }}><span>Software Developer Intern</span><span>Jun - Aug 2023</span></div>
            <div style={{ fontSize: 11, color: '#666', marginBottom: 4 }}>TCS, Mumbai</div>
            <ul style={{ fontSize: 11, color: '#444', paddingLeft: 18, margin: 0 }}>
              <li>Developed REST APIs serving 1000+ requests/day using Node.js and Express</li>
              <li>Reduced page load time by 40% through code optimization and lazy loading</li>
            </ul>
          </div>
          <h2 style={{ fontSize: 13, color: accent, borderBottom: `1px solid ${accent}`, paddingBottom: 3, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Technical Skills</h2>
          <div style={{ fontSize: 11, color: '#444', marginBottom: 12 }}>
            <div><strong>Languages:</strong> JavaScript, Python, Java, SQL, HTML, CSS</div>
            <div><strong>Frameworks:</strong> React, Node.js, Express, Django, Bootstrap</div>
            <div><strong>Tools:</strong> Git, Docker, AWS, MongoDB, PostgreSQL, Postman</div>
          </div>
          <h2 style={{ fontSize: 13, color: accent, borderBottom: `1px solid ${accent}`, paddingBottom: 3, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Projects</h2>
          <div>
            <div style={{ fontSize: 12, fontWeight: 'bold' }}>E-Commerce Platform <span style={{ fontWeight: 'normal', color: accent, fontSize: 11 }}>— React, Node.js, MongoDB</span></div>
            <p style={{ fontSize: 11, color: '#444', margin: '2px 0' }}>Built a full-stack e-commerce app with auth, product catalog, cart, and Stripe payment integration.</p>
          </div>
        </div>
        <div className="template-modal-footer">
          <p>💡 All templates are ATS-friendly. Use the Resume Builder to create your resume with this style.</p>
        </div>
      </div>
    </div>
  );
}

export default function ResumeTemplates() {
  const [preview, setPreview] = useState(null);

  return (
    <div className="templates-page">
      <div className="tips-header">
        <h1>Resume <span className="gradient-text">Templates</span></h1>
        <p>ATS-friendly resume templates designed for tech professionals and MCA graduates</p>
      </div>

      <div className="templates-grid">
        {TEMPLATES.map(t => (
          <div key={t.id} className="template-card">
            <div className="template-thumb" style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}dd)` }}>
              <div className="template-mini">
                <div className="mini-header" style={{ borderColor: t.color === '#1e293b' ? '#fff' : '#fff8' }} />
                <div className="mini-line w80" /><div className="mini-line w60" />
                <div className="mini-section" /><div className="mini-line w90" /><div className="mini-line w70" /><div className="mini-line w85" />
                <div className="mini-section" /><div className="mini-line w75" /><div className="mini-line w65" />
              </div>
            </div>
            <div className="template-info">
              <h3>{t.name}</h3>
              <p>{t.desc}</p>
              <div className="template-tags">
                {t.tags.map(tag => <span key={tag} className="template-tag">{tag}</span>)}
              </div>
              <div className="template-actions">
                <button className="btn-secondary btn-sm" onClick={() => setPreview(t)}><FiEye /> Preview</button>
                <button className="btn-primary btn-sm" onClick={() => setPreview(t)}><FiDownload /> Use Template</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {preview && <TemplatePreview template={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}
