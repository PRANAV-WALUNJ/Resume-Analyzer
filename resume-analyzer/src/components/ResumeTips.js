import React, { useState } from 'react';
import { FiBookOpen, FiLayout, FiTarget, FiAward, FiCode, FiAlertCircle } from 'react-icons/fi';

const TIPS = [
  {
    id: 'structure',
    icon: <FiLayout />,
    title: 'Resume Structure',
    color: '#6366f1',
    tips: [
      'Keep your resume to 1-2 pages maximum',
      'Use clear section headings: Education, Experience, Skills, Projects',
      'Put your name and contact info at the very top',
      'Use reverse chronological order (newest first)',
      'Include email, phone, LinkedIn, and GitHub links',
      'Use consistent formatting throughout (fonts, spacing, bullet points)',
    ],
  },
  {
    id: 'ats',
    icon: <FiTarget />,
    title: 'ATS Optimization',
    color: '#10b981',
    tips: [
      'Use standard section headings that ATS can recognize',
      'Avoid tables, columns, images, and graphics — ATS can\'t read them',
      'Use standard fonts like Arial, Calibri, or Times New Roman',
      'Save as PDF to preserve formatting',
      'Include keywords from the job description',
      'Don\'t use headers/footers — some ATS skip them',
      'Avoid abbreviations without spelling them out first',
    ],
  },
  {
    id: 'content',
    icon: <FiBookOpen />,
    title: 'Content Writing',
    color: '#f59e0b',
    tips: [
      'Start bullet points with strong action verbs (Developed, Built, Led, Optimized)',
      'Quantify achievements: "Improved load time by 40%", "Managed team of 5"',
      'Avoid weak phrases like "Responsible for" or "Helped with"',
      'Tailor your resume for each job application',
      'Focus on impact and results, not just duties',
      'Use the STAR method: Situation, Task, Action, Result',
    ],
  },
  {
    id: 'skills',
    icon: <FiCode />,
    title: 'Technical Skills (MCA)',
    color: '#8b5cf6',
    tips: [
      'List programming languages: Java, Python, JavaScript, C++, SQL',
      'Include frameworks: React, Node.js, Spring Boot, Django',
      'Add databases: MySQL, MongoDB, PostgreSQL',
      'Mention tools: Git, Docker, AWS, VS Code, Postman',
      'Include concepts: Data Structures, Algorithms, OOP, DBMS, OS',
      'Add relevant certifications: AWS, Google Cloud, etc.',
      'Group skills by category for better readability',
    ],
  },
  {
    id: 'projects',
    icon: <FiAward />,
    title: 'Projects Section',
    color: '#ec4899',
    tips: [
      'Include 2-4 significant projects with descriptions',
      'Mention the tech stack used for each project',
      'Add GitHub links or live demo URLs',
      'Describe the problem solved and your specific contribution',
      'Highlight any unique features or challenges overcome',
      'Include academic projects, hackathon projects, and personal projects',
    ],
  },
  {
    id: 'mistakes',
    icon: <FiAlertCircle />,
    title: 'Common Mistakes',
    color: '#ef4444',
    tips: [
      'Don\'t include a photo (unless specifically required)',
      'Don\'t list irrelevant hobbies or personal details',
      'Don\'t use "I", "me", or "my" — use implied first person',
      'Don\'t include references or "References available upon request"',
      'Don\'t use fancy templates with graphics for online applications',
      'Don\'t lie or exaggerate — it will backfire in interviews',
      'Proofread for spelling and grammar errors',
    ],
  },
];

export default function ResumeTips() {
  const [activeId, setActiveId] = useState('structure');
  const active = TIPS.find(t => t.id === activeId);

  return (
    <div className="tips-page">
      <div className="tips-header">
        <h1>Resume Building <span className="gradient-text">Guide</span></h1>
        <p>Expert tips to help you build a powerful, ATS-friendly resume for your MCA career</p>
      </div>
      <div className="tips-layout">
        <div className="tips-sidebar">
          {TIPS.map(tip => (
            <button key={tip.id} className={`tip-nav ${activeId === tip.id ? 'active' : ''}`} onClick={() => setActiveId(tip.id)} style={{ '--accent': tip.color }}>
              {tip.icon} {tip.title}
            </button>
          ))}
        </div>
        <div className="tips-content">
          <div className="tip-card-main" style={{ '--accent': active.color }}>
            <div className="tip-card-header">
              <span className="tip-icon" style={{ background: active.color }}>{active.icon}</span>
              <h2>{active.title}</h2>
            </div>
            <ul className="tip-list">
              {active.tips.map((tip, i) => (
                <li key={i}>
                  <span className="tip-number" style={{ background: active.color }}>{i + 1}</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
