import React, { useState } from 'react';
import { FiHome, FiZap, FiFileText, FiEdit3, FiMessageSquare, FiTrendingUp, FiGrid, FiMenu, FiX } from 'react-icons/fi';

const TABS = [
  { id: 'dashboard', label: 'Home', icon: <FiHome /> },
  { id: 'analyzer', label: 'Analyzer', icon: <FiZap /> },
  { id: 'builder', label: 'Builder', icon: <FiEdit3 /> },
  { id: 'templates', label: 'Templates', icon: <FiGrid /> },
  { id: 'tips', label: 'Tips', icon: <FiFileText /> },
  { id: 'interview', label: 'Interview', icon: <FiMessageSquare /> },
  { id: 'skillgap', label: 'Skill Gap', icon: <FiTrendingUp /> },
];

export default function Header({ activeTab, setActiveTab }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id) => { setActiveTab(id); setMenuOpen(false); };

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo" onClick={() => handleNav('dashboard')} style={{ cursor: 'pointer' }}>
          <div className="logo-icon">R</div>
          <span>ResumeAI <small>Pro</small></span>
        </div>
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
        <nav className={`nav-tabs ${menuOpen ? 'open' : ''}`}>
          {TABS.map(tab => (
            <button key={tab.id} className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`} onClick={() => handleNav(tab.id)}>
              {tab.icon} <span className="nav-label">{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
