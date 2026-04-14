# Use Case Diagrams — ResumeAI Pro

---

## 1. Main System Use Case Diagram

```
                    ╔══════════════════════════════════════════════╗
                    ║           ResumeAI Pro System                ║
                    ║                                              ║
                    ║   ┌─────────────────────────────────────┐   ║
                    ║   │  UC01: Upload Resume                 │   ║
                    ║   └─────────────────────────────────────┘   ║
                    ║                                              ║
                    ║   ┌─────────────────────────────────────┐   ║
                    ║   │  UC02: View ATS Score                │   ║
                    ║   └─────────────────────────────────────┘   ║
                    ║                                              ║
                    ║   ┌─────────────────────────────────────┐   ║
                    ║   │  UC03: View Detailed Issues          │   ║
                    ║   └─────────────────────────────────────┘   ║
                    ║                                              ║
  ┌──────────┐      ║   ┌─────────────────────────────────────┐   ║
  │          │      ║   │  UC04: View Strengths                │   ║
  │  USER /  │──────╬──►│                                     │   ║
  │ STUDENT  │      ║   └─────────────────────────────────────┘   ║
  │          │      ║                                              ║
  └──────────┘      ║   ┌─────────────────────────────────────┐   ║
                    ║   │  UC05: View Improvement Suggestions  │   ║
                    ║   └─────────────────────────────────────┘   ║
                    ║                                              ║
                    ║   ┌─────────────────────────────────────┐   ║
                    ║   │  UC06: Analyze Keywords              │   ║
                    ║   └─────────────────────────────────────┘   ║
                    ║                                              ║
                    ║   ┌─────────────────────────────────────┐   ║
                    ║   │  UC07: Build Resume                  │   ║
                    ║   └─────────────────────────────────────┘   ║
                    ║                                              ║
                    ║   ┌─────────────────────────────────────┐   ║
                    ║   │  UC08: Practice Interview Questions  │   ║
                    ║   └─────────────────────────────────────┘   ║
                    ║                                              ║
                    ║   ┌─────────────────────────────────────┐   ║
                    ║   │  UC09: Analyze Skill Gap             │   ║
                    ║   └─────────────────────────────────────┘   ║
                    ║                                              ║
                    ║   ┌─────────────────────────────────────┐   ║
                    ║   │  UC10: Browse Resume Templates       │   ║
                    ║   └─────────────────────────────────────┘   ║
                    ║                                              ║
                    ╚══════════════════════════════════════════════╝
```

---

## 2. Use Case Descriptions

### UC01 — Upload Resume
| Field | Detail |
|---|---|
| Use Case ID | UC01 |
| Use Case Name | Upload Resume |
| Actor | User |
| Description | User uploads a PDF or TXT resume file for analysis |
| Precondition | User is on the Analyzer page |
| Main Flow | 1. User drags file to drop zone OR clicks to browse<br>2. System validates file type (PDF/TXT)<br>3. System extracts text using PDF.js or FileReader<br>4. System runs analysis engine<br>5. Results are displayed |
| Alternate Flow | If invalid file type → Show error alert |
| Postcondition | Analysis results displayed on screen |

### UC02 — View ATS Score
| Field | Detail |
|---|---|
| Use Case ID | UC02 |
| Use Case Name | View ATS Score |
| Actor | User |
| Description | User views the ATS compatibility score with breakdown |
| Precondition | Resume has been uploaded and analyzed (UC01) |
| Main Flow | 1. System displays circular progress bar with score<br>2. Score label shown (Great/Needs Work/Poor)<br>3. Score breakdown shown for 4 categories |
| Postcondition | User understands their ATS compatibility |

### UC03 — View Detailed Issues
| Field | Detail |
|---|---|
| Use Case ID | UC03 |
| Use Case Name | View Detailed Issues |
| Actor | User |
| Description | User views categorized issues with severity and fix suggestions |
| Precondition | Resume analyzed (UC01) |
| Main Flow | 1. User clicks "Issues" tab<br>2. Issues grouped by category<br>3. Each issue shows severity badge and fix suggestion |
| Postcondition | User knows exactly what to fix |

### UC04 — View Strengths
| Field | Detail |
|---|---|
| Use Case ID | UC04 |
| Use Case Name | View Strengths |
| Actor | User |
| Description | User views positive aspects of their resume |
| Precondition | Resume analyzed (UC01) |
| Main Flow | 1. User clicks "Strengths" tab<br>2. System displays strength cards with icons |
| Postcondition | User knows what to keep in their resume |

### UC05 — View Improvement Suggestions
| Field | Detail |
|---|---|
| Use Case ID | UC05 |
| Use Case Name | View Improvement Suggestions |
| Actor | User |
| Description | User views prioritized suggestions to improve resume |
| Precondition | Resume analyzed (UC01) |
| Main Flow | 1. User clicks "Improvements" tab<br>2. Suggestions shown sorted by priority (high/medium/low)<br>3. Each suggestion has category label |
| Postcondition | User has actionable improvement plan |

### UC06 — Analyze Keywords
| Field | Detail |
|---|---|
| Use Case ID | UC06 |
| Use Case Name | Analyze Keywords |
| Actor | User |
| Description | User views technical keywords found/missing in resume |
| Precondition | Resume analyzed (UC01) |
| Main Flow | 1. User clicks "Keywords" tab<br>2. 5 categories shown: Languages, Frameworks, Databases, Tools, Concepts<br>3. Found keywords shown in green |
| Postcondition | User knows which technical skills to add |

### UC07 — Build Resume
| Field | Detail |
|---|---|
| Use Case ID | UC07 |
| Use Case Name | Build Resume |
| Actor | User |
| Description | User creates a new resume using the step-by-step builder |
| Precondition | User navigates to Builder page |
| Main Flow | 1. User fills 7 steps (Personal, Education, Experience, Skills, Projects, Certifications, Preview)<br>2. Live preview updates as user types<br>3. User clicks Download/Print<br>4. Browser print dialog opens |
| Postcondition | User has a printable/downloadable resume |

### UC08 — Practice Interview Questions
| Field | Detail |
|---|---|
| Use Case ID | UC08 |
| Use Case Name | Practice Interview Questions |
| Actor | User |
| Description | User practices technical interview questions with model answers |
| Precondition | User navigates to Interview page |
| Main Flow | 1. User selects role (Frontend/Backend/Full Stack/DSA)<br>2. Questions listed with difficulty badges<br>3. User clicks question to expand answer<br>4. User reads Do's and Don'ts panel |
| Postcondition | User is better prepared for interviews |

### UC09 — Analyze Skill Gap
| Field | Detail |
|---|---|
| Use Case ID | UC09 |
| Use Case Name | Analyze Skill Gap |
| Actor | User |
| Description | User compares their skills against job requirements |
| Precondition | User navigates to Skill Gap page |
| Main Flow | 1. User selects target job role<br>2. User enters their skills (comma-separated)<br>3. User clicks Analyze<br>4. System shows match %, matched skills, missing skills, bonus skills |
| Postcondition | User knows what skills to learn next |

### UC10 — Browse Resume Templates
| Field | Detail |
|---|---|
| Use Case ID | UC10 |
| Use Case Name | Browse Resume Templates |
| Actor | User |
| Description | User browses and previews ATS-friendly resume templates |
| Precondition | User navigates to Templates page |
| Main Flow | 1. User sees 6 template cards<br>2. User clicks Preview<br>3. Modal opens with full resume preview<br>4. User can print/use the template |
| Postcondition | User has a template to base their resume on |

---

## 3. Use Case Relationship Diagram

```
                    ┌─────────────────────────────────────┐
                    │                                     │
  ┌──────────┐      │  ┌──────────────────────────────┐  │
  │          │      │  │  <<include>>                 │  │
  │  USER    │──────┼─►│  UC01: Upload Resume         │  │
  │          │      │  └──────────────┬───────────────┘  │
  └──────────┘      │                 │                   │
                    │        <<extend>>│                   │
                    │    ┌────────────┴──────────────┐    │
                    │    │                           │    │
                    │    ▼                           ▼    │
                    │  ┌──────────┐          ┌──────────┐ │
                    │  │ UC02:    │          │ UC03:    │ │
                    │  │ ATS Score│          │ Issues   │ │
                    │  └──────────┘          └──────────┘ │
                    │                                     │
                    │  ┌──────────┐          ┌──────────┐ │
                    │  │ UC04:    │          │ UC05:    │ │
                    │  │Strengths │          │Suggestions│ │
                    │  └──────────┘          └──────────┘ │
                    │                                     │
                    │  ┌──────────┐          ┌──────────┐ │
                    │  │ UC06:    │          │ UC07:    │ │
                    │  │Keywords  │          │ Builder  │ │
                    │  └──────────┘          └──────────┘ │
                    │                                     │
                    │  ┌──────────┐          ┌──────────┐ │
                    │  │ UC08:    │          │ UC09:    │ │
                    │  │Interview │          │SkillGap  │ │
                    │  └──────────┘          └──────────┘ │
                    │                                     │
                    │  ┌──────────┐                       │
                    │  │ UC10:    │                       │
                    │  │Templates │                       │
                    │  └──────────┘                       │
                    │                                     │
                    └─────────────────────────────────────┘
```
