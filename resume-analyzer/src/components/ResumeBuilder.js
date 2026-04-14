import React, { useState, useRef } from 'react';
import { FiUser, FiBriefcase, FiBook, FiCode, FiFolder, FiAward, FiDownload, FiPlus, FiTrash2, FiEye } from 'react-icons/fi';

const INITIAL = {
  name: '', email: '', phone: '', linkedin: '', github: '', location: '',
  summary: '',
  education: [{ degree: '', institution: '', year: '', gpa: '' }],
  experience: [{ title: '', company: '', duration: '', points: [''] }],
  skills: { languages: '', frameworks: '', databases: '', tools: '' },
  projects: [{ name: '', tech: '', description: '', link: '' }],
  certifications: [''],
};

const STEPS = [
  { id: 'personal', label: 'Personal Info', icon: <FiUser /> },
  { id: 'education', label: 'Education', icon: <FiBook /> },
  { id: 'experience', label: 'Experience', icon: <FiBriefcase /> },
  { id: 'skills', label: 'Skills', icon: <FiCode /> },
  { id: 'projects', label: 'Projects', icon: <FiFolder /> },
  { id: 'extras', label: 'Certifications', icon: <FiAward /> },
  { id: 'preview', label: 'Preview', icon: <FiEye /> },
];

export default function ResumeBuilder() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(INITIAL);
  const previewRef = useRef();

  const set = (field, value) => setData(prev => ({ ...prev, [field]: value }));

  const handleDownload = () => {
    const content = previewRef.current;
    if (!content) return;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`<html><head><title>${data.name || 'Resume'}</title><style>
      body{font-family:Arial,sans-serif;max-width:800px;margin:0 auto;padding:40px;color:#1a1a1a;line-height:1.5;font-size:13px}
      h1{font-size:24px;margin:0 0 4px} h2{font-size:15px;border-bottom:2px solid #333;padding-bottom:4px;margin:16px 0 8px;text-transform:uppercase;letter-spacing:1px}
      .contact{color:#555;font-size:12px;margin-bottom:12px} .contact a{color:#2563eb}
      .entry{margin-bottom:10px} .entry-header{display:flex;justify-content:space-between;font-weight:bold} .entry-sub{color:#555;font-size:12px}
      ul{margin:4px 0;padding-left:20px} li{margin-bottom:2px}
      .skills-grid{display:grid;grid-template-columns:1fr 1fr;gap:4px 20px} .skill-row span:first-child{font-weight:bold}
      .project-tech{color:#2563eb;font-size:12px}
    </style></head><body>${content.innerHTML}</body></html>`);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="builder-page">
      <div className="builder-header">
        <h1>Resume <span className="gradient-text">Builder</span></h1>
        <p>Build a professional, ATS-friendly resume step by step</p>
      </div>

      <div className="builder-steps">
        {STEPS.map((s, i) => (
          <button key={s.id} className={`builder-step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`} onClick={() => setStep(i)}>
            <span className="step-dot">{i < step ? '✓' : s.icon}</span>
            <span className="step-label">{s.label}</span>
          </button>
        ))}
      </div>

      <div className="builder-content">
        {step === 0 && <PersonalStep data={data} set={set} />}
        {step === 1 && <EducationStep data={data} set={set} />}
        {step === 2 && <ExperienceStep data={data} set={set} />}
        {step === 3 && <SkillsStep data={data} set={set} />}
        {step === 4 && <ProjectsStep data={data} set={set} />}
        {step === 5 && <ExtrasStep data={data} set={set} />}
        {step === 6 && <PreviewStep data={data} previewRef={previewRef} onDownload={handleDownload} />}

        <div className="builder-nav">
          {step > 0 && <button className="btn-secondary" onClick={() => setStep(step - 1)}>← Previous</button>}
          {step < STEPS.length - 1 && <button className="btn-primary" onClick={() => setStep(step + 1)}>Next →</button>}
        </div>
      </div>
    </div>
  );
}

function Input({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <div className="form-field">
      <label>{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );
}

function Textarea({ label, value, onChange, placeholder, rows = 3 }) {
  return (
    <div className="form-field">
      <label>{label}</label>
      <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows} />
    </div>
  );
}

function PersonalStep({ data, set }) {
  return (
    <div className="form-section">
      <h3><FiUser /> Personal Information</h3>
      <div className="form-grid">
        <Input label="Full Name" value={data.name} onChange={v => set('name', v)} placeholder="Pranav Walunj" />
        <Input label="Email" value={data.email} onChange={v => set('email', v)} placeholder="pranav@email.com" type="email" />
        <Input label="Phone" value={data.phone} onChange={v => set('phone', v)} placeholder="+91 98765 43210" />
        <Input label="Location" value={data.location} onChange={v => set('location', v)} placeholder="Mumbai, India" />
        <Input label="LinkedIn" value={data.linkedin} onChange={v => set('linkedin', v)} placeholder="linkedin.com/in/pranav" />
        <Input label="GitHub" value={data.github} onChange={v => set('github', v)} placeholder="github.com/pranav" />
      </div>
      <Textarea label="Professional Summary" value={data.summary} onChange={v => set('summary', v)} placeholder="MCA graduate with strong skills in full-stack development..." rows={3} />
    </div>
  );
}

function EducationStep({ data, set }) {
  const update = (i, field, val) => {
    const arr = [...data.education];
    arr[i] = { ...arr[i], [field]: val };
    set('education', arr);
  };
  const add = () => set('education', [...data.education, { degree: '', institution: '', year: '', gpa: '' }]);
  const remove = (i) => set('education', data.education.filter((_, idx) => idx !== i));

  return (
    <div className="form-section">
      <h3><FiBook /> Education</h3>
      {data.education.map((edu, i) => (
        <div key={i} className="form-entry">
          <div className="form-entry-header">
            <span>Education #{i + 1}</span>
            {data.education.length > 1 && <button className="btn-icon-danger" onClick={() => remove(i)}><FiTrash2 /></button>}
          </div>
          <div className="form-grid">
            <Input label="Degree" value={edu.degree} onChange={v => update(i, 'degree', v)} placeholder="MCA" />
            <Input label="Institution" value={edu.institution} onChange={v => update(i, 'institution', v)} placeholder="Mumbai University" />
            <Input label="Year" value={edu.year} onChange={v => update(i, 'year', v)} placeholder="2022 - 2024" />
            <Input label="CGPA / %" value={edu.gpa} onChange={v => update(i, 'gpa', v)} placeholder="8.5 CGPA" />
          </div>
        </div>
      ))}
      <button className="btn-add" onClick={add}><FiPlus /> Add Education</button>
    </div>
  );
}

function ExperienceStep({ data, set }) {
  const update = (i, field, val) => {
    const arr = [...data.experience];
    arr[i] = { ...arr[i], [field]: val };
    set('experience', arr);
  };
  const updatePoint = (i, pi, val) => {
    const arr = [...data.experience];
    arr[i].points = [...arr[i].points];
    arr[i].points[pi] = val;
    set('experience', arr);
  };
  const addPoint = (i) => {
    const arr = [...data.experience];
    arr[i].points = [...arr[i].points, ''];
    set('experience', arr);
  };
  const add = () => set('experience', [...data.experience, { title: '', company: '', duration: '', points: [''] }]);
  const remove = (i) => set('experience', data.experience.filter((_, idx) => idx !== i));

  return (
    <div className="form-section">
      <h3><FiBriefcase /> Experience / Internships</h3>
      {data.experience.map((exp, i) => (
        <div key={i} className="form-entry">
          <div className="form-entry-header">
            <span>Experience #{i + 1}</span>
            {data.experience.length > 1 && <button className="btn-icon-danger" onClick={() => remove(i)}><FiTrash2 /></button>}
          </div>
          <div className="form-grid">
            <Input label="Job Title" value={exp.title} onChange={v => update(i, 'title', v)} placeholder="Software Developer Intern" />
            <Input label="Company" value={exp.company} onChange={v => update(i, 'company', v)} placeholder="TCS" />
            <Input label="Duration" value={exp.duration} onChange={v => update(i, 'duration', v)} placeholder="Jun 2023 - Aug 2023" />
          </div>
          <div className="form-field">
            <label>Key Achievements (use action verbs!)</label>
            {exp.points.map((p, pi) => (
              <input key={pi} value={p} onChange={e => updatePoint(i, pi, e.target.value)} placeholder={`• ${['Developed REST APIs serving 1000+ requests/day', 'Reduced page load time by 40%', 'Collaborated with team of 5 developers'][pi] || 'Achievement...'}`} className="point-input" />
            ))}
            <button className="btn-add-small" onClick={() => addPoint(i)}><FiPlus /> Add Point</button>
          </div>
        </div>
      ))}
      <button className="btn-add" onClick={add}><FiPlus /> Add Experience</button>
    </div>
  );
}

function SkillsStep({ data, set }) {
  const update = (field, val) => set('skills', { ...data.skills, [field]: val });
  return (
    <div className="form-section">
      <h3><FiCode /> Technical Skills</h3>
      <p className="form-hint">Separate skills with commas. Include keywords from job descriptions for better ATS scores.</p>
      <Input label="Programming Languages" value={data.skills.languages} onChange={v => update('languages', v)} placeholder="JavaScript, Python, Java, C++, SQL" />
      <Input label="Frameworks & Libraries" value={data.skills.frameworks} onChange={v => update('frameworks', v)} placeholder="React, Node.js, Express, Django, Bootstrap" />
      <Input label="Databases" value={data.skills.databases} onChange={v => update('databases', v)} placeholder="MySQL, MongoDB, PostgreSQL, Firebase" />
      <Input label="Tools & Platforms" value={data.skills.tools} onChange={v => update('tools', v)} placeholder="Git, Docker, AWS, VS Code, Postman, Linux" />
    </div>
  );
}

function ProjectsStep({ data, set }) {
  const update = (i, field, val) => {
    const arr = [...data.projects];
    arr[i] = { ...arr[i], [field]: val };
    set('projects', arr);
  };
  const add = () => set('projects', [...data.projects, { name: '', tech: '', description: '', link: '' }]);
  const remove = (i) => set('projects', data.projects.filter((_, idx) => idx !== i));

  return (
    <div className="form-section">
      <h3><FiFolder /> Projects</h3>
      {data.projects.map((proj, i) => (
        <div key={i} className="form-entry">
          <div className="form-entry-header">
            <span>Project #{i + 1}</span>
            {data.projects.length > 1 && <button className="btn-icon-danger" onClick={() => remove(i)}><FiTrash2 /></button>}
          </div>
          <div className="form-grid">
            <Input label="Project Name" value={proj.name} onChange={v => update(i, 'name', v)} placeholder="E-Commerce Platform" />
            <Input label="Tech Stack" value={proj.tech} onChange={v => update(i, 'tech', v)} placeholder="React, Node.js, MongoDB" />
            <Input label="Link (optional)" value={proj.link} onChange={v => update(i, 'link', v)} placeholder="github.com/pranav/project" />
          </div>
          <Textarea label="Description" value={proj.description} onChange={v => update(i, 'description', v)} placeholder="Built a full-stack e-commerce platform with user auth, product catalog, cart, and payment integration. Handled 500+ concurrent users." rows={2} />
        </div>
      ))}
      <button className="btn-add" onClick={add}><FiPlus /> Add Project</button>
    </div>
  );
}

function ExtrasStep({ data, set }) {
  const update = (i, val) => {
    const arr = [...data.certifications];
    arr[i] = val;
    set('certifications', arr);
  };
  const add = () => set('certifications', [...data.certifications, '']);

  return (
    <div className="form-section">
      <h3><FiAward /> Certifications & Achievements</h3>
      {data.certifications.map((c, i) => (
        <Input key={i} label={`Certification #${i + 1}`} value={c} onChange={v => update(i, v)} placeholder="AWS Cloud Practitioner, Google IT Support, etc." />
      ))}
      <button className="btn-add" onClick={add}><FiPlus /> Add Certification</button>
    </div>
  );
}

function PreviewStep({ data, previewRef, onDownload }) {
  return (
    <div className="preview-section">
      <div className="preview-actions">
        <h3><FiEye /> Resume Preview</h3>
        <button className="btn-primary" onClick={onDownload}><FiDownload /> Download / Print</button>
      </div>
      <div className="resume-preview" ref={previewRef}>
        <h1>{data.name || 'Your Name'}</h1>
        <div className="contact">
          {[data.email, data.phone, data.location, data.linkedin, data.github].filter(Boolean).join(' • ')}
        </div>

        {data.summary && <><h2>Professional Summary</h2><p>{data.summary}</p></>}

        {data.education.some(e => e.degree) && (
          <><h2>Education</h2>
            {data.education.filter(e => e.degree).map((e, i) => (
              <div key={i} className="entry">
                <div className="entry-header"><span>{e.degree}</span><span>{e.year}</span></div>
                <div className="entry-sub">{e.institution} {e.gpa && `| ${e.gpa}`}</div>
              </div>
            ))}
          </>
        )}

        {data.experience.some(e => e.title) && (
          <><h2>Experience</h2>
            {data.experience.filter(e => e.title).map((e, i) => (
              <div key={i} className="entry">
                <div className="entry-header"><span>{e.title}</span><span>{e.duration}</span></div>
                <div className="entry-sub">{e.company}</div>
                <ul>{e.points.filter(Boolean).map((p, pi) => <li key={pi}>{p}</li>)}</ul>
              </div>
            ))}
          </>
        )}

        {Object.values(data.skills).some(Boolean) && (
          <><h2>Technical Skills</h2>
            <div className="skills-grid">
              {data.skills.languages && <div className="skill-row"><span>Languages:</span> {data.skills.languages}</div>}
              {data.skills.frameworks && <div className="skill-row"><span>Frameworks:</span> {data.skills.frameworks}</div>}
              {data.skills.databases && <div className="skill-row"><span>Databases:</span> {data.skills.databases}</div>}
              {data.skills.tools && <div className="skill-row"><span>Tools:</span> {data.skills.tools}</div>}
            </div>
          </>
        )}

        {data.projects.some(p => p.name) && (
          <><h2>Projects</h2>
            {data.projects.filter(p => p.name).map((p, i) => (
              <div key={i} className="entry">
                <div className="entry-header"><span>{p.name}</span>{p.link && <span>{p.link}</span>}</div>
                <div className="project-tech">{p.tech}</div>
                <p>{p.description}</p>
              </div>
            ))}
          </>
        )}

        {data.certifications.some(Boolean) && (
          <><h2>Certifications</h2>
            <ul>{data.certifications.filter(Boolean).map((c, i) => <li key={i}>{c}</li>)}</ul>
          </>
        )}
      </div>
    </div>
  );
}
