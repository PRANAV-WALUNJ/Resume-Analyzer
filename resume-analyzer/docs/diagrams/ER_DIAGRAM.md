# Entity Relationship (ER) Diagram — ResumeAI Pro

> Note: This application is client-side only (no database). The ER diagram represents the logical data entities and their relationships within the application state.

---

## 1. Entity Relationship Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│   ┌──────────────────┐          ┌──────────────────────────────┐   │
│   │      RESUME      │          │        ANALYSIS RESULT       │   │
│   ├──────────────────┤  1    1  ├──────────────────────────────┤   │
│   │ PK: fileName     │◄────────►│ PK: analysisId               │   │
│   │    fileSize      │generates │    atsScore (0-100)          │   │
│   │    fileType      │          │    wordCount                 │   │
│   │    rawText       │          │    sentenceCount             │   │
│   │    uploadTime    │          │    createdAt                 │   │
│   └──────────────────┘          └──────────────┬───────────────┘   │
│                                                │                   │
│                    ┌───────────────────────────┤                   │
│                    │           │               │                   │
│                    ▼           ▼               ▼                   │
│   ┌──────────────────┐  ┌──────────────┐  ┌──────────────────┐    │
│   │  SCORE_BREAKDOWN │  │   SECTIONS   │  │    KEYWORDS      │    │
│   ├──────────────────┤  ├──────────────┤  ├──────────────────┤    │
│   │ sections (0-30)  │  │ found[]      │  │ languages[]      │    │
│   │ keywords (0-25)  │  │ missing[]    │  │ frameworks[]     │    │
│   │ formatting(0-25) │  │              │  │ databases[]      │    │
│   │ content (0-20)   │  │              │  │ tools[]          │    │
│   └──────────────────┘  └──────────────┘  │ concepts[]       │    │
│                                           │ totalFound       │    │
│                                           └──────────────────┘    │
│                                                                     │
│   ┌──────────────────┐  ┌──────────────┐  ┌──────────────────┐    │
│   │     ISSUES       │  │  STRENGTHS   │  │   SUGGESTIONS    │    │
│   ├──────────────────┤  ├──────────────┤  ├──────────────────┤    │
│   │ category         │  │ title        │  │ category         │    │
│   │ title            │  │ detail       │  │ text             │    │
│   │ description      │  │ icon         │  │ priority         │    │
│   │ severity         │  │              │  │ (high/med/low)   │    │
│   │ fix              │  │              │  │                  │    │
│   └──────────────────┘  └──────────────┘  └──────────────────┘    │
│                                                                     │
│   ┌──────────────────┐  ┌──────────────┐                          │
│   │   READABILITY    │  │GRAMMAR_ISSUES│                          │
│   ├──────────────────┤  ├──────────────┤                          │
│   │ score (0-100)    │  │ message      │                          │
│   │ level            │  │ fix          │                          │
│   │ color            │  │ count        │                          │
│   │ avgWordsSentence │  │ severity     │                          │
│   │ avgSyllablesWord │  │              │                          │
│   └──────────────────┘  └──────────────┘                          │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 2. Resume Builder Entity Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                     RESUME BUILDER ENTITIES                         │
│                                                                     │
│   ┌──────────────────────────────────────────────────────────┐     │
│   │                    RESUME_DATA                           │     │
│   ├──────────────────────────────────────────────────────────┤     │
│   │ name, email, phone, linkedin, github, location, summary  │     │
│   └──────────────────────────────────────────────────────────┘     │
│                              │                                      │
│         ┌────────────────────┼────────────────────┐                │
│         │                    │                    │                │
│         ▼                    ▼                    ▼                │
│   ┌───────────┐       ┌───────────┐       ┌───────────────┐        │
│   │ EDUCATION │       │EXPERIENCE │       │    SKILLS     │        │
│   ├───────────┤       ├───────────┤       ├───────────────┤        │
│   │ degree    │       │ title     │       │ languages     │        │
│   │institution│       │ company   │       │ frameworks    │        │
│   │ year      │       │ duration  │       │ databases     │        │
│   │ gpa       │       │ points[]  │       │ tools         │        │
│   └───────────┘       └───────────┘       └───────────────┘        │
│   (1 to many)         (1 to many)                                  │
│                                                                     │
│         ┌────────────────────┬────────────────────┐                │
│         │                    │                    │                │
│         ▼                    ▼                    ▼                │
│   ┌───────────┐       ┌───────────┐       ┌───────────────┐        │
│   │ PROJECTS  │       │  CERTS    │       │    PREVIEW    │        │
│   ├───────────┤       ├───────────┤       ├───────────────┤        │
│   │ name      │       │ name      │       │ HTML output   │        │
│   │ tech      │       │           │       │ printable     │        │
│   │description│       │           │       │               │        │
│   │ link      │       │           │       │               │        │
│   └───────────┘       └───────────┘       └───────────────┘        │
│   (1 to many)         (1 to many)                                  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 3. Skill Gap Analyzer Entity Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                  SKILL GAP ENTITIES                          │
│                                                              │
│   ┌─────────────────┐         ┌─────────────────────────┐   │
│   │   JOB_TEMPLATE  │  1   M  │      USER_SKILLS        │   │
│   ├─────────────────┤◄───────►├─────────────────────────┤   │
│   │ id              │compared │ skillsList[]             │   │
│   │ title           │  with   │ (comma-separated input)  │   │
│   │ skills[]        │         └─────────────────────────┘   │
│   └────────┬────────┘                                        │
│            │                                                 │
│            ▼                                                 │
│   ┌─────────────────────────────────────────────────────┐   │
│   │                  GAP_RESULT                         │   │
│   ├─────────────────────────────────────────────────────┤   │
│   │ matched[]      — skills user has that job needs     │   │
│   │ missing[]      — skills job needs that user lacks   │   │
│   │ extra[]        — skills user has beyond job needs   │   │
│   │ matchPercent   — (matched/total) × 100              │   │
│   │ jobTitle       — name of selected role              │   │
│   └─────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────┘
```

---

## 4. Interview Prep Entity Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                INTERVIEW PREP ENTITIES                       │
│                                                              │
│   ┌─────────────────┐                                        │
│   │      ROLE       │                                        │
│   ├─────────────────┤                                        │
│   │ id              │                                        │
│   │ title           │                                        │
│   │ color           │                                        │
│   └────────┬────────┘                                        │
│            │ 1                                               │
│            │ has many                                        │
│            │ M                                               │
│            ▼                                                 │
│   ┌─────────────────┐         ┌─────────────────────────┐   │
│   │    QUESTION     │         │       DOS_DONTS         │   │
│   ├─────────────────┤         ├─────────────────────────┤   │
│   │ q (question)    │         │ dos[]                   │   │
│   │ a (answer)      │         │ donts[]                 │   │
│   │ difficulty      │         │                         │   │
│   │ (Easy/Med/Hard) │         │                         │   │
│   └─────────────────┘         └─────────────────────────┘   │
└──────────────────────────────────────────────────────────────┘
```

---

## 5. Attribute Details Table

### RESUME Entity
| Attribute | Type | Description |
|---|---|---|
| fileName | String | Name of uploaded file |
| fileSize | Number | Size in KB |
| fileType | String | "application/pdf" or "text/plain" |
| rawText | String | Extracted text content |
| uploadTime | DateTime | When file was uploaded |

### ANALYSIS_RESULT Entity
| Attribute | Type | Description |
|---|---|---|
| atsScore | Number (0-100) | Overall ATS compatibility score |
| wordCount | Number | Total words in resume |
| sentenceCount | Number | Total sentences detected |
| scoreBreakdown | Object | Sections, keywords, formatting, content scores |

### ISSUE Entity
| Attribute | Type | Description |
|---|---|---|
| category | String | Contact / Content / Language / ATS / Formatting |
| title | String | Short issue title |
| description | String | Detailed explanation |
| severity | Enum | critical / high / medium / low |
| fix | String | How to fix the issue |

### SUGGESTION Entity
| Attribute | Type | Description |
|---|---|---|
| category | String | Structure / Impact / Language / Keywords / Contact / Content |
| text | String | The suggestion text |
| priority | Enum | high / medium / low |
