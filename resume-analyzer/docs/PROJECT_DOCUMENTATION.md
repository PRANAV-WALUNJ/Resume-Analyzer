# ResumeAI Pro — Full Project Documentation

**Project Title:** ResumeAI Pro — AI-Powered Resume Analyzer  
**Technology:** React.js, JavaScript, PDF.js  
**Type:** MCA Final Year Project  
**Developer:** Pranav Walunj  
**Year:** 2024  

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Objectives](#2-objectives)
3. [Features](#3-features)
4. [System Requirements](#4-system-requirements)
5. [Technology Stack](#5-technology-stack)
6. [System Architecture](#6-system-architecture)
7. [Module Description](#7-module-description)
8. [Database / Data Flow](#8-database--data-flow)
9. [Installation & Setup](#9-installation--setup)
10. [Testing](#10-testing)
11. [Conclusion](#11-conclusion)
12. [References](#12-references)

---

## 1. Project Overview

ResumeAI Pro is a fully client-side, AI-powered resume analysis web application built using React.js. It allows users to upload their resume (PDF or TXT), and instantly receive:

- An **ATS (Applicant Tracking System) compatibility score**
- **Detailed issue detection** with severity levels
- **Strength analysis** highlighting what's good
- **Loophole detection** finding weak points
- **Improvement suggestions** with priority levels
- **Technical keyword analysis** across 5 categories
- **Grammar and style checks**
- **Readability scoring** using Flesch Reading Ease
- A **Resume Builder** with live preview and print/download
- **Interview Preparation** with role-based Q&A
- **Skill Gap Analyzer** comparing skills to job requirements
- **Resume Templates** gallery with 6 ATS-friendly designs

The entire application runs in the browser — no backend server, no API keys, no data is uploaded to any server. This ensures complete privacy.

---

## 2. Objectives

### Primary Objectives
- Build a tool that helps students and professionals improve their resumes
- Implement ATS scoring algorithm that mimics real ATS systems
- Provide actionable, specific feedback rather than generic advice
- Make the tool accessible without any login or payment

### Secondary Objectives
- Provide a resume builder for creating resumes from scratch
- Offer interview preparation resources
- Help users identify skill gaps for target job roles
- Provide ATS-friendly resume templates

---

## 3. Features

| Feature | Description |
|---|---|
| Resume Upload | Drag & drop or click to upload PDF/TXT |
| ATS Score | 0-100 score with 4-category breakdown |
| Issue Detection | Categorized issues with severity (critical/high/medium/low) |
| Strengths Panel | Highlights positive aspects of the resume |
| Loopholes Panel | Identifies weak points and missing elements |
| Suggestions Panel | Prioritized improvement recommendations |
| Keyword Analysis | 5 categories: Languages, Frameworks, Databases, Tools, Concepts |
| Readability Score | Flesch Reading Ease with detailed stats |
| Grammar Check | Detects passive language, buzzwords, first-person usage |
| Sections Check | Verifies presence of 6 required resume sections |
| Resume Builder | 7-step form with live preview and print/download |
| Interview Prep | 4 role categories with Q&A and Do's & Don'ts |
| Skill Gap Analyzer | Compare skills against 6 job role requirements |
| Templates Gallery | 6 ATS-friendly templates with preview |
| Resume Tips | 6-category guide for MCA students |

---

## 4. System Requirements

### Hardware Requirements
| Component | Minimum | Recommended |
|---|---|---|
| Processor | Intel Core i3 / AMD Ryzen 3 | Intel Core i5 or above |
| RAM | 4 GB | 8 GB |
| Storage | 500 MB free | 1 GB free |
| Display | 1024×768 | 1920×1080 |
| Internet | Required (initial load) | Broadband |

### Software Requirements
| Software | Version |
|---|---|
| Node.js | v16.0 or above |
| npm | v8.0 or above |
| Web Browser | Chrome 90+, Firefox 88+, Edge 90+ |
| OS | Windows 10/11, macOS 10.15+, Ubuntu 20.04+ |
| Code Editor | VS Code (recommended) |

---

## 5. Technology Stack

### Frontend
- **React.js 19** — UI framework
- **JavaScript (ES6+)** — Core logic
- **CSS3** — Styling with custom properties, animations, grid/flexbox

### Libraries
| Library | Version | Purpose |
|---|---|---|
| pdfjs-dist | 3.11.174 | PDF text extraction |
| react-circular-progressbar | 2.2.0 | ATS score circular chart |
| react-icons | 5.6.0 | Icon components |
| framer-motion | 12.x | Animations |

### Tools
- **Create React App** — Project scaffolding
- **Git** — Version control
- **npm** — Package management

---

## 6. System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    USER BROWSER                          │
│                                                         │
│  ┌──────────┐    ┌──────────────┐    ┌───────────────┐  │
│  │  Header  │    │   Main App   │    │    Footer     │  │
│  │  (Nav)   │    │  (Router)    │    │               │  │
│  └──────────┘    └──────┬───────┘    └───────────────┘  │
│                         │                               │
│         ┌───────────────┼───────────────┐               │
│         ▼               ▼               ▼               │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐         │
│  │ Dashboard  │  │  Analyzer  │  │  Builder   │         │
│  └────────────┘  └─────┬──────┘  └────────────┘         │
│                        │                                │
│              ┌─────────┴──────────┐                     │
│              ▼                    ▼                     │
│       ┌────────────┐      ┌──────────────┐              │
│       │ PDF Parser │      │ ATS Analyzer │              │
│       │ (pdfjs)    │      │  (Engine)    │              │
│       └────────────┘      └──────┬───────┘              │
│                                  │                      │
│              ┌───────────────────┼──────────────┐       │
│              ▼                   ▼              ▼       │
│       ┌──────────┐        ┌──────────┐   ┌──────────┐   │
│       │  Score   │        │ Analysis │   │ Grammar  │   │
│       │  Card    │        │ Results  │   │  Check   │   │
│       └──────────┘        └──────────┘   └──────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Component Hierarchy
```
App
├── Header
├── Dashboard
├── Analyzer Page
│   ├── ResumeUploader
│   ├── ATSScoreCard
│   └── AnalysisResults
│       ├── IssuesPanel
│       ├── StrengthsPanel
│       ├── WeaknessesPanel
│       ├── SuggestionsPanel
│       ├── KeywordsPanel
│       ├── ReadabilityPanel
│       ├── GrammarPanel
│       └── SectionsPanel
├── ResumeBuilder
├── ResumeTemplates
├── ResumeTips
├── InterviewPrep
├── SkillGap
└── Footer
```

---

## 7. Module Description

### Module 1: Resume Upload Module
- Accepts PDF and TXT file formats
- Supports drag-and-drop and click-to-browse
- Uses PDF.js to extract text from PDF files
- FileReader API for TXT files
- Shows file name, size, and loading state

### Module 2: ATS Analysis Engine
The core analysis engine (`resumeAnalyzer.js`) performs:

**ATS Score Calculation (100 points total):**
| Category | Max Points | Criteria |
|---|---|---|
| Sections | 30 | 6 required sections checked |
| Keywords | 25 | Technical keywords across 5 categories |
| Formatting | 25 | Email, phone, length, metrics |
| Content | 20 | Action verbs, weak words, word count |

**Issue Detection Categories:**
- Contact (email, phone, LinkedIn, GitHub)
- Content (word count, metrics)
- Language (weak words, action verbs)
- ATS (missing sections, keyword density)
- Formatting (capitalization, sentence length)
- Readability (Flesch Reading Ease)

### Module 3: Resume Builder
- 7-step wizard: Personal → Education → Experience → Skills → Projects → Certifications → Preview
- Live preview with white paper-style rendering
- Print/Download via browser print API
- Dynamic add/remove entries for education, experience, projects

### Module 4: Interview Preparation
- 4 role categories: Frontend, Backend, Full Stack, DSA
- 6 questions per role with model answers
- Difficulty badges: Easy / Medium / Hard
- Do's and Don'ts panel

### Module 5: Skill Gap Analyzer
- 6 job role templates with tracked skills
- User inputs their skills (comma-separated)
- Fuzzy matching to find matched/missing/bonus skills
- Visual match percentage with color coding

### Module 6: Resume Templates
- 6 template designs with live preview modal
- Template preview shows sample resume with user's name
- All templates are ATS-friendly

---

## 8. Database / Data Flow

This application is entirely client-side — no database is used. All data is stored in React state (in-memory) and cleared on page refresh.

### Data Flow Diagram (Text)
```
User uploads PDF/TXT
        │
        ▼
PDF.js / FileReader extracts raw text
        │
        ▼
analyzeResume(text) called
        │
        ├──► analyzeSections()     → found[], missing[]
        ├──► analyzeKeywords()     → categories{}, totalFound
        ├──► analyzeFormatting()   → issues[], score
        ├──► calculateContentScore() → score (0-1)
        ├──► findStrengths()       → strengths[]
        ├──► findWeaknesses()      → weaknesses[]
        ├──► findDetailedIssues()  → issues[]
        ├──► calculateReadability() → score, level
        └──► checkGrammar()        → grammarIssues[]
                │
                ▼
        Result object returned
                │
                ▼
        React state updated
                │
                ▼
        UI re-renders with results
```

### Key Data Structures

**Analysis Result Object:**
```javascript
{
  atsScore: Number,          // 0-100
  scoreBreakdown: {
    sections: Number,        // 0-30
    keywords: Number,        // 0-25
    formatting: Number,      // 0-25
    content: Number          // 0-20
  },
  sections: {
    found: String[],
    missing: String[]
  },
  keywords: {
    categories: Object,
    totalFound: Number
  },
  strengths: Array,
  weaknesses: Array,
  suggestions: Array,
  issues: Array,
  readability: Object,
  grammarIssues: Array,
  wordCount: Number,
  sentenceCount: Number
}
```

---

## 9. Installation & Setup

### Step 1: Prerequisites
```bash
# Check Node.js version
node --version   # Should be v16+

# Check npm version
npm --version    # Should be v8+
```

### Step 2: Clone / Navigate to Project
```bash
cd c:\Pranav\Website\MCA-Project\resume-analyzer
```

### Step 3: Install Dependencies
```bash
npm install
```

### Step 4: Run Development Server
```bash
npm start
# Opens http://localhost:3000
```

### Step 5: Build for Production
```bash
npm run build
# Creates optimized build in /build folder
```

### Project Structure
```
resume-analyzer/
├── public/
│   ├── index.html
│   └── pdf.worker.min.js      ← PDF.js worker
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Dashboard.js
│   │   ├── ResumeUploader.js
│   │   ├── ATSScoreCard.js
│   │   ├── AnalysisResults.js
│   │   ├── ResumeBuilder.js
│   │   ├── ResumeTemplates.js
│   │   ├── ResumeTips.js
│   │   ├── InterviewPrep.js
│   │   └── SkillGap.js
│   ├── utils/
│   │   ├── resumeAnalyzer.js  ← Core ATS engine
│   │   └── pdfParser.js       ← PDF text extraction
│   ├── App.js
│   ├── App.css
│   └── index.js
├── docs/                      ← This documentation folder
│   ├── diagrams/
│   └── PROJECT_DOCUMENTATION.md
└── package.json
```

---

## 10. Testing

### Manual Test Cases

| Test ID | Test Case | Input | Expected Output | Status |
|---|---|---|---|---|
| TC01 | Upload valid PDF | Resume PDF file | Analysis results displayed | ✅ Pass |
| TC02 | Upload TXT file | Resume TXT file | Analysis results displayed | ✅ Pass |
| TC03 | Upload invalid file | .docx file | Error message shown | ✅ Pass |
| TC04 | ATS Score range | Any resume | Score between 0-100 | ✅ Pass |
| TC05 | Missing email | Resume without email | Issue flagged as critical | ✅ Pass |
| TC06 | Keyword detection | Resume with React, Python | Keywords shown in green | ✅ Pass |
| TC07 | Resume Builder | Fill all steps | Preview renders correctly | ✅ Pass |
| TC08 | Print/Download | Click download button | Browser print dialog opens | ✅ Pass |
| TC09 | Skill Gap | Select role + enter skills | Match % calculated | ✅ Pass |
| TC10 | Interview Q&A | Click question | Answer expands | ✅ Pass |
| TC11 | Template Preview | Click Preview button | Modal opens with preview | ✅ Pass |
| TC12 | Mobile responsive | Resize to 375px | Layout adjusts correctly | ✅ Pass |
| TC13 | Navigation | Click all nav tabs | Correct page renders | ✅ Pass |
| TC14 | Drag & Drop | Drag PDF to drop zone | File accepted, analyzed | ✅ Pass |

---

## 11. Conclusion

ResumeAI Pro successfully demonstrates the application of modern web technologies to solve a real-world problem faced by job seekers. The project achieves all its primary objectives:

- ✅ Implements a comprehensive ATS scoring algorithm
- ✅ Provides detailed, actionable feedback
- ✅ Runs entirely client-side for privacy
- ✅ Includes resume building, templates, interview prep, and skill gap analysis
- ✅ Responsive design works on all devices
- ✅ No backend required — zero infrastructure cost

### Future Enhancements
- Integration with real job posting APIs for keyword matching
- AI-powered rewriting suggestions using OpenAI API
- Resume comparison (before vs after)
- Export analysis report as PDF
- User accounts to save multiple resumes
- LinkedIn profile import

---

## 12. References

1. React.js Documentation — https://react.dev
2. PDF.js Documentation — https://mozilla.github.io/pdf.js/
3. Flesch Reading Ease Formula — Flesch, R. (1948). A new readability yardstick
4. ATS Systems Overview — https://www.jobscan.co/applicant-tracking-systems
5. Resume Best Practices — https://www.linkedin.com/help/linkedin/answer/resume
6. MDN Web Docs — https://developer.mozilla.org
7. npm Registry — https://www.npmjs.com
8. Create React App — https://create-react-app.dev
