import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ResumeUploader from './components/ResumeUploader';
import ATSScoreCard from './components/ATSScoreCard';
import AnalysisResults from './components/AnalysisResults';
import ResumeBuilder from './components/ResumeBuilder';
import ResumeTemplates from './components/ResumeTemplates';
import ResumeTips from './components/ResumeTips';
import InterviewPrep from './components/InterviewPrep';
import SkillGap from './components/SkillGap';
import { extractTextFromPDF, extractTextFromTxt } from './utils/pdfParser';
import { analyzeResume } from './utils/resumeAnalyzer';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileSelect = useCallback(async (file) => {
    setIsAnalyzing(true);
    setResult(null);
    try {
      const text = file.type === 'application/pdf'
        ? await extractTextFromPDF(file)
        : await extractTextFromTxt(file);
      await new Promise(r => setTimeout(r, 1500));
      setResult(analyzeResume(text));
    } catch (err) {
      console.error(err);
      alert('Error reading file. Please try a different file.');
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard setActiveTab={setActiveTab} />;
      case 'analyzer': return (
        <div className="analyzer-page">
          <ResumeUploader onFileSelect={handleFileSelect} isAnalyzing={isAnalyzing} />
          {result && (
            <div className="results-section">
              <ATSScoreCard result={result} />
              <AnalysisResults result={result} />
            </div>
          )}
        </div>
      );
      case 'builder': return <ResumeBuilder />;
      case 'templates': return <ResumeTemplates />;
      case 'tips': return <ResumeTips />;
      case 'interview': return <InterviewPrep />;
      case 'skillgap': return <SkillGap />;
      default: return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="app">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main">{renderPage()}</main>
      <footer className="footer">
        <p>ResumeAI Pro — MCA Project © {new Date().getFullYear()} | Built with React</p>
      </footer>
    </div>
  );
}
