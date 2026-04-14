# Flowchart Diagrams — ResumeAI Pro

---

## 1. Main Application Flowchart

```
                        ┌─────────────────┐
                        │   USER OPENS    │
                        │   APPLICATION   │
                        └────────┬────────┘
                                 │
                                 ▼
                        ┌─────────────────┐
                        │  DASHBOARD PAGE │
                        │  (Home Screen)  │
                        └────────┬────────┘
                                 │
                    ┌────────────┼────────────┐
                    │            │            │
                    ▼            ▼            ▼
             ┌──────────┐ ┌──────────┐ ┌──────────┐
             │ ANALYZER │ │ BUILDER  │ │  OTHER   │
             │   TAB    │ │   TAB    │ │  PAGES   │
             └────┬─────┘ └────┬─────┘ └──────────┘
                  │            │
                  ▼            ▼
         ┌──────────────┐  ┌──────────────┐
         │ UPLOAD RESUME│  │  STEP-BY-STEP│
         │  (PDF/TXT)   │  │    FORM      │
         └──────┬───────┘  └──────┬───────┘
                │                 │
                ▼                 ▼
         ┌──────────────┐  ┌──────────────┐
         │  VALID FILE? │  │  FILL STEPS  │
         └──────┬───────┘  │  1-7         │
                │           └──────┬───────┘
         ┌──────┴──────┐          │
         │             │          ▼
        YES            NO  ┌──────────────┐
         │             │   │LIVE PREVIEW  │
         │        ┌────┴───┤  + DOWNLOAD  │
         │        │ SHOW   └──────────────┘
         │        │ ERROR  
         │        └────────
         ▼
  ┌──────────────┐
  │ EXTRACT TEXT │
  │  FROM FILE   │
  └──────┬───────┘
         │
         ▼
  ┌──────────────┐
  │  RUN ATS     │
  │  ANALYSIS    │
  │  ENGINE      │
  └──────┬───────┘
         │
         ▼
  ┌──────────────┐
  │  DISPLAY     │
  │  RESULTS     │
  │  (8 TABS)    │
  └──────────────┘
```

---

## 2. Resume Upload & Analysis Flowchart

```
        START
          │
          ▼
  ┌───────────────┐
  │ User clicks   │
  │ upload / drag │
  │ & drops file  │
  └───────┬───────┘
          │
          ▼
  ┌───────────────┐
  │ Check file    │◄──── Invalid ────► Show Error Alert
  │ type (PDF/TXT)│                    "Please upload PDF or TXT"
  └───────┬───────┘
          │ Valid
          ▼
  ┌───────────────┐
  │ Show loading  │
  │ spinner       │
  │ "Analyzing..."│
  └───────┬───────┘
          │
          ▼
  ┌───────────────┐
  │ Is PDF?       │
  └───────┬───────┘
          │
    ┌─────┴──────┐
   YES           NO
    │             │
    ▼             ▼
┌────────┐  ┌────────┐
│PDF.js  │  │FileRdr │
│extract │  │readText│
│text    │  │        │
└───┬────┘  └───┬────┘
    │            │
    └─────┬──────┘
          │
          ▼
  ┌───────────────┐
  │ analyzeResume │
  │ (text)        │
  └───────┬───────┘
          │
          ├──► analyzeSections()
          ├──► analyzeKeywords()
          ├──► analyzeFormatting()
          ├──► findStrengths()
          ├──► findWeaknesses()
          ├──► findDetailedIssues()
          ├──► calculateReadability()
          └──► checkGrammar()
          │
          ▼
  ┌───────────────┐
  │ Return result │
  │ object        │
  └───────┬───────┘
          │
          ▼
  ┌───────────────┐
  │ Update React  │
  │ state         │
  └───────┬───────┘
          │
          ▼
  ┌───────────────┐
  │ Render:       │
  │ - ATS Score   │
  │ - 8 Tab Panels│
  └───────────────┘
          │
         END
```

---

## 3. ATS Score Calculation Flowchart

```
        INPUT: Resume Text
              │
              ▼
  ┌─────────────────────┐
  │  SECTION ANALYSIS   │
  │  Check 6 sections:  │
  │  Contact, Education,│
  │  Experience, Skills,│
  │  Projects, Summary  │
  └──────────┬──────────┘
             │
             ▼
  sectionScore = (found/6) × 30
             │
             ▼
  ┌─────────────────────┐
  │  KEYWORD ANALYSIS   │
  │  Check 5 categories:│
  │  Languages,         │
  │  Frameworks,        │
  │  Databases,         │
  │  Tools, Concepts    │
  └──────────┬──────────┘
             │
             ▼
  keywordScore = min(found/10, 1) × 25
             │
             ▼
  ┌─────────────────────┐
  │ FORMATTING ANALYSIS │
  │ Check:              │
  │ - Email present?    │
  │ - Phone present?    │
  │ - Word count OK?    │
  │ - Has metrics?      │
  │ - LinkedIn/GitHub?  │
  └──────────┬──────────┘
             │
             ▼
  formattingScore = score × 25
             │
             ▼
  ┌─────────────────────┐
  │  CONTENT ANALYSIS   │
  │ Check:              │
  │ - Action verbs      │
  │ - Weak words        │
  │ - Word count range  │
  │ - Quantified items  │
  └──────────┬──────────┘
             │
             ▼
  contentScore = score × 20
             │
             ▼
  ┌─────────────────────┐
  │  FINAL ATS SCORE    │
  │                     │
  │  = sectionScore     │
  │  + keywordScore     │
  │  + formattingScore  │
  │  + contentScore     │
  │                     │
  │  Capped at 100      │
  └──────────┬──────────┘
             │
             ▼
  ┌──────────────────────────────┐
  │  Score ≥ 75 → "Great" 🟢    │
  │  Score ≥ 50 → "Needs Work" 🟡│
  │  Score < 50 → "Poor" 🔴     │
  └──────────────────────────────┘
```

---

## 4. Resume Builder Flowchart

```
  START BUILDER
       │
       ▼
  ┌─────────┐
  │ STEP 1  │ Personal Info
  │         │ Name, Email, Phone,
  │         │ LinkedIn, GitHub
  └────┬────┘
       │ Next →
       ▼
  ┌─────────┐
  │ STEP 2  │ Education
  │         │ Degree, Institution,
  │         │ Year, CGPA
  └────┬────┘
       │ Next →
       ▼
  ┌─────────┐
  │ STEP 3  │ Experience
  │         │ Title, Company,
  │         │ Duration, Points
  └────┬────┘
       │ Next →
       ▼
  ┌─────────┐
  │ STEP 4  │ Skills
  │         │ Languages, Frameworks,
  │         │ Databases, Tools
  └────┬────┘
       │ Next →
       ▼
  ┌─────────┐
  │ STEP 5  │ Projects
  │         │ Name, Tech Stack,
  │         │ Description, Link
  └────┬────┘
       │ Next →
       ▼
  ┌─────────┐
  │ STEP 6  │ Certifications
  │         │ Add certifications
  │         │ & achievements
  └────┬────┘
       │ Next →
       ▼
  ┌─────────┐
  │ STEP 7  │ Preview
  │         │ Live white-paper
  │         │ resume preview
  └────┬────┘
       │
       ▼
  ┌─────────────────┐
  │ Click Download  │
  └────────┬────────┘
           │
           ▼
  ┌─────────────────┐
  │ Open print      │
  │ window with     │
  │ formatted HTML  │
  └────────┬────────┘
           │
           ▼
  ┌─────────────────┐
  │ User prints /   │
  │ saves as PDF    │
  └─────────────────┘
```
