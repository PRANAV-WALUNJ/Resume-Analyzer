# ResumeAI Pro

An AI-powered resume analyzer built with React.js. Upload your resume and instantly get an ATS score, detailed issues, strengths, keyword analysis, grammar check, and improvement suggestions — all running in your browser with zero backend.

---

## Prerequisites

Make sure you have the following installed before running this project:

| Tool | Required Version | Download |
|------|-----------------|---------|
| Node.js | v16.0 or above | https://nodejs.org |
| npm | v8.0 or above | Comes with Node.js |
| Git | Any | https://git-scm.com |

### Check your versions

```bash
node --version
npm --version
git --version
```

---

## Getting Started

### Step 1 — Navigate to the project folder

```bash
cd c:\Pranav\Website\MCA-Project\resume-analyzer
```

### Step 2 — Install dependencies

```bash
npm install
```

### Step 3 — Start the development server

```bash
npm start
```

The app will automatically open at **http://localhost:3000**

---

## All Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install all project dependencies |
| `npm start` | Start development server at localhost:3000 |
| `npm run build` | Create optimized production build in `/build` folder |
| `npm test` | Run test suite |
| `npm run eject` | Eject from Create React App (irreversible) |

---

## Project Structure

```
resume-analyzer/
├── public/
│   ├── index.html
│   └── pdf.worker.min.js       ← PDF.js worker (required for PDF parsing)
├── src/
│   ├── components/
│   │   ├── Header.js            ← Navigation bar
│   │   ├── Dashboard.js         ← Home / landing page
│   │   ├── ResumeUploader.js    ← Drag & drop file upload
│   │   ├── ATSScoreCard.js      ← ATS score with circular chart
│   │   ├── AnalysisResults.js   ← 8-tab analysis results panel
│   │   ├── ResumeBuilder.js     ← Step-by-step resume builder
│   │   ├── ResumeTemplates.js   ← 6 ATS-friendly templates
│   │   ├── ResumeTips.js        ← Resume writing guide
│   │   ├── InterviewPrep.js     ← Interview Q&A by role
│   │   └── SkillGap.js          ← Skill gap analyzer
│   ├── utils/
│   │   ├── resumeAnalyzer.js    ← Core ATS analysis engine
│   │   └── pdfParser.js         ← PDF & TXT text extraction
│   ├── App.js                   ← Main app + routing
│   ├── App.css                  ← All styles
│   └── index.js                 ← Entry point
├── docs/
│   ├── PROJECT_DOCUMENTATION.md
│   └── diagrams/
│       ├── FLOWCHARTS.md
│       ├── USE_CASE_DIAGRAM.md
│       └── ER_DIAGRAM.md
├── package.json
└── README.md
```

---

## Features

- **ATS Score** — 0–100 score with breakdown across 4 categories
- **Issues Panel** — Categorized issues with severity (critical / high / medium / low) and fix suggestions
- **Strengths Panel** — Highlights what's good in your resume
- **Loopholes Panel** — Finds weak points and missing elements
- **Improvements Panel** — Prioritized actionable suggestions
- **Keywords Panel** — Detects 50+ technical keywords across 5 categories
- **Readability Score** — Flesch Reading Ease with sentence/word stats
- **Grammar Check** — Detects passive language, buzzwords, first-person usage
- **Sections Check** — Verifies 6 required resume sections
- **Resume Builder** — 7-step form with live preview and print/download
- **Interview Prep** — Role-based Q&A (Frontend, Backend, Full Stack, DSA)
- **Skill Gap Analyzer** — Compare your skills against 6 job roles
- **Templates Gallery** — 6 ATS-friendly resume templates with preview

---

## Dependencies

```json
"pdfjs-dist": "3.11.174"
"react": "^19.2.5"
"react-dom": "^19.2.5"
"react-circular-progressbar": "^2.2.0"
"react-icons": "^5.6.0"
"framer-motion": "^12.38.0"
"react-scripts": "5.0.1"
```

---

## Supported File Formats

| Format | Extension | Support |
|--------|-----------|---------|
| PDF | .pdf | ✅ Full support |
| Plain Text | .txt | ✅ Full support |
| Word Document | .docx | ❌ Not supported |

---

## Browser Support

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ |
| Firefox 88+ | ✅ |
| Edge 90+ | ✅ |
| Safari 14+ | ✅ |

---

## Common Issues & Fixes

**Port 3000 already in use**
```bash
# Windows — find and kill the process
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Then restart
npm start
```

**npm install fails**
```bash
# Clear cache and retry
npm cache clean --force
npm install
```

**PDF not parsing correctly**
- Make sure `pdf.worker.min.js` exists in the `public/` folder
- If missing, copy it manually:
```bash
copy node_modules\pdfjs-dist\build\pdf.worker.min.js public\pdf.worker.min.js
```

---

## Production Build

```bash
# Create optimized build
npm run build

# Serve the build locally (optional)
npx serve -s build
```

The `/build` folder can be deployed to any static hosting:
- GitHub Pages
- Netlify
- Vercel
- AWS S3

---

## Project Info

| Field | Detail |
|-------|--------|
| Developer | Pranav Walunj |
| Type | MCA Final Year Project |
| Year | 2024 |
| Tech Stack | React.js, JavaScript, CSS3, PDF.js |
| Backend | None (fully client-side) |
| License | MIT |
