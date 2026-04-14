import React, { useState } from 'react';
import { FiMessageSquare, FiChevronDown, FiChevronUp, FiStar, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';

const ROLES = [
  {
    id: 'frontend',
    title: 'Frontend Developer',
    color: '#6366f1',
    questions: [
      { q: 'What is the Virtual DOM in React?', a: 'The Virtual DOM is a lightweight JavaScript representation of the real DOM. React uses it to batch updates efficiently — it compares the new virtual DOM with the previous one (diffing), then updates only the changed parts in the real DOM (reconciliation). This makes React fast.', difficulty: 'Medium' },
      { q: 'Explain the difference between var, let, and const.', a: 'var is function-scoped and hoisted. let is block-scoped and not hoisted. const is block-scoped and cannot be reassigned (but objects/arrays can be mutated). Always prefer const, use let when reassignment is needed, avoid var.', difficulty: 'Easy' },
      { q: 'What are React Hooks? Name the most common ones.', a: 'Hooks let you use state and lifecycle features in functional components. Common hooks: useState (state), useEffect (side effects), useContext (context), useRef (DOM refs), useMemo (memoization), useCallback (memoized callbacks), useReducer (complex state).', difficulty: 'Medium' },
      { q: 'How does CSS Flexbox differ from Grid?', a: 'Flexbox is one-dimensional (row OR column) — great for component layouts. Grid is two-dimensional (rows AND columns) — great for page layouts. Use Flexbox for navbars, cards; use Grid for full page structures.', difficulty: 'Easy' },
      { q: 'What is CORS and how do you handle it?', a: 'Cross-Origin Resource Sharing — a browser security feature that blocks requests to different domains. Handle it by: setting Access-Control-Allow-Origin headers on the server, using a proxy in development, or configuring CORS middleware (e.g., cors package in Express).', difficulty: 'Hard' },
      { q: 'Explain event delegation in JavaScript.', a: 'Instead of attaching event listeners to each child element, you attach one listener to the parent. Events bubble up from child to parent, so the parent catches them. This improves performance with many elements and handles dynamically added elements.', difficulty: 'Medium' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Developer',
    color: '#10b981',
    questions: [
      { q: 'What is REST API? What are its principles?', a: 'REST (Representational State Transfer) is an architectural style for APIs. Principles: Stateless (no server-side sessions), Client-Server separation, Uniform Interface (standard HTTP methods), Resource-based URLs, Cacheable responses, Layered system.', difficulty: 'Easy' },
      { q: 'Explain the difference between SQL and NoSQL databases.', a: 'SQL: structured, table-based, ACID compliant, fixed schema (MySQL, PostgreSQL). NoSQL: flexible schema, document/key-value/graph based, horizontally scalable, eventual consistency (MongoDB, Redis). Choose SQL for complex queries/transactions, NoSQL for scalability/flexibility.', difficulty: 'Medium' },
      { q: 'What is middleware in Express.js?', a: 'Middleware functions execute during the request-response cycle. They have access to req, res, and next(). Used for: logging, authentication, error handling, parsing body, CORS. They execute in order and can modify req/res or end the cycle.', difficulty: 'Medium' },
      { q: 'How do you handle authentication in a web app?', a: 'Common approaches: JWT (stateless tokens stored client-side), Session-based (server stores session, client gets cookie), OAuth (third-party login like Google). JWT flow: user logs in → server creates signed token → client sends token in Authorization header → server verifies.', difficulty: 'Hard' },
      { q: 'What is database indexing and why is it important?', a: 'An index is a data structure that speeds up data retrieval (like a book index). Without it, the DB does full table scans. Indexes improve SELECT performance but slow down INSERT/UPDATE. Create indexes on frequently queried columns, foreign keys, and WHERE clause columns.', difficulty: 'Medium' },
      { q: 'Explain the concept of microservices.', a: 'Microservices architecture breaks an app into small, independent services that communicate via APIs. Each service handles one business function, has its own database, and can be deployed independently. Benefits: scalability, tech flexibility, fault isolation. Challenges: complexity, data consistency.', difficulty: 'Hard' },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full Stack Developer',
    color: '#f59e0b',
    questions: [
      { q: 'Describe the complete request-response cycle of a web application.', a: 'User enters URL → DNS resolves domain to IP → Browser sends HTTP request → Server receives request → Routes to handler → Processes logic (DB queries, etc.) → Sends HTTP response → Browser receives response → Parses HTML/CSS/JS → Renders page → Executes JavaScript.', difficulty: 'Medium' },
      { q: 'How would you optimize a slow web application?', a: 'Frontend: code splitting, lazy loading, image optimization, caching, CDN, minimize re-renders. Backend: database indexing, query optimization, caching (Redis), pagination, connection pooling. General: compression (gzip), minimize HTTP requests, use HTTP/2, profiling tools.', difficulty: 'Hard' },
      { q: 'What is the difference between SSR and CSR?', a: 'CSR (Client-Side Rendering): browser downloads empty HTML + JS, JS renders content. Fast navigation, slower initial load. SSR (Server-Side Rendering): server generates full HTML, sends to browser. Faster initial load, better SEO. Next.js supports both + SSG (Static Site Generation).', difficulty: 'Medium' },
      { q: 'Explain Git branching strategies.', a: 'GitFlow: main, develop, feature/*, release/*, hotfix/* branches. GitHub Flow: main + feature branches with PRs. Trunk-based: everyone commits to main with feature flags. Best practices: meaningful branch names, small PRs, code reviews, CI/CD integration.', difficulty: 'Easy' },
      { q: 'How do you ensure security in a full-stack application?', a: 'Input validation/sanitization, parameterized queries (prevent SQL injection), XSS prevention (escape output), CSRF tokens, HTTPS, secure headers (Helmet.js), rate limiting, authentication/authorization, environment variables for secrets, dependency auditing.', difficulty: 'Hard' },
      { q: 'What is Docker and why is it useful?', a: 'Docker packages applications into containers — lightweight, portable environments with all dependencies included. Benefits: consistent dev/prod environments ("works on my machine" solved), easy deployment, isolation, scalability. Dockerfile defines the image, docker-compose orchestrates multiple containers.', difficulty: 'Medium' },
    ],
  },
  {
    id: 'dsa',
    title: 'DSA & Problem Solving',
    color: '#8b5cf6',
    questions: [
      { q: 'What is the time complexity of common sorting algorithms?', a: 'Bubble Sort: O(n²), Selection Sort: O(n²), Insertion Sort: O(n²), Merge Sort: O(n log n), Quick Sort: O(n log n) avg / O(n²) worst, Heap Sort: O(n log n). For interviews, know Merge Sort and Quick Sort implementations.', difficulty: 'Medium' },
      { q: 'Explain the difference between Stack and Queue.', a: 'Stack: LIFO (Last In, First Out) — push/pop from top. Use cases: undo, recursion, expression evaluation. Queue: FIFO (First In, First Out) — enqueue at rear, dequeue from front. Use cases: BFS, task scheduling, print queue.', difficulty: 'Easy' },
      { q: 'What is Dynamic Programming?', a: 'DP solves complex problems by breaking them into overlapping subproblems and storing results (memoization/tabulation) to avoid recomputation. Steps: identify subproblems, define recurrence relation, decide top-down (recursion + memo) or bottom-up (iteration). Classic examples: Fibonacci, Knapsack, LCS.', difficulty: 'Hard' },
      { q: 'How does a HashMap work internally?', a: 'HashMap stores key-value pairs using a hash function. The hash function converts the key to an array index. Collisions (same index) are handled by chaining (linked list at each index) or open addressing. Average O(1) for get/put, O(n) worst case with many collisions.', difficulty: 'Medium' },
      { q: 'Explain BFS and DFS graph traversal.', a: 'BFS (Breadth-First Search): uses a queue, explores level by level, finds shortest path in unweighted graphs. DFS (Depth-First Search): uses a stack/recursion, explores as deep as possible before backtracking, used for cycle detection, topological sort, connected components.', difficulty: 'Medium' },
      { q: 'What is the difference between Array and Linked List?', a: 'Array: contiguous memory, O(1) random access, O(n) insert/delete. Linked List: non-contiguous, O(n) access, O(1) insert/delete at known position. Arrays are cache-friendly. Use arrays for frequent access, linked lists for frequent insertions/deletions.', difficulty: 'Easy' },
    ],
  },
];

const DOS_DONTS = {
  dos: [
    'Research the company thoroughly before the interview',
    'Practice the STAR method for behavioral questions',
    'Prepare 2-3 questions to ask the interviewer',
    'Dress professionally (even for video calls)',
    'Arrive 10-15 minutes early',
    'Bring copies of your resume',
    'Follow up with a thank-you email within 24 hours',
    'Be honest about what you don\'t know',
    'Show enthusiasm and positive body language',
    'Practice coding problems on a whiteboard/paper',
  ],
  donts: [
    'Don\'t badmouth previous employers',
    'Don\'t lie about your skills or experience',
    'Don\'t give vague answers — be specific with examples',
    'Don\'t interrupt the interviewer',
    'Don\'t check your phone during the interview',
    'Don\'t memorize answers word-for-word',
    'Don\'t forget to ask about next steps',
    'Don\'t panic if you don\'t know an answer',
    'Don\'t give one-word answers',
    'Don\'t skip the mock interview practice',
  ],
};

export default function InterviewPrep() {
  const [activeRole, setActiveRole] = useState('frontend');
  const [expandedQ, setExpandedQ] = useState(null);
  const [showDos, setShowDos] = useState(true);
  const role = ROLES.find(r => r.id === activeRole);

  return (
    <div className="interview-page">
      <div className="tips-header">
        <h1>Interview <span className="gradient-text">Preparation</span></h1>
        <p>Practice common technical interview questions with detailed answers</p>
      </div>

      <div className="role-selector">
        {ROLES.map(r => (
          <button key={r.id} className={`role-btn ${activeRole === r.id ? 'active' : ''}`} onClick={() => { setActiveRole(r.id); setExpandedQ(null); }} style={{ '--accent': r.color }}>
            {r.title}
          </button>
        ))}
      </div>

      <div className="interview-layout">
        <div className="questions-list">
          <h3><FiMessageSquare /> {role.title} Questions</h3>
          {role.questions.map((item, i) => (
            <div key={i} className={`question-card ${expandedQ === i ? 'expanded' : ''}`}>
              <button className="question-header" onClick={() => setExpandedQ(expandedQ === i ? null : i)}>
                <div className="question-left">
                  <span className={`diff-badge ${item.difficulty.toLowerCase()}`}>{item.difficulty}</span>
                  <span className="question-text">{item.q}</span>
                </div>
                {expandedQ === i ? <FiChevronUp /> : <FiChevronDown />}
              </button>
              {expandedQ === i && (
                <div className="answer-section">
                  <div className="answer-label"><FiStar /> Model Answer</div>
                  <p>{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="dos-donts-card">
          <div className="dos-donts-tabs">
            <button className={`dd-tab ${showDos ? 'active do' : ''}`} onClick={() => setShowDos(true)}>✅ Do's</button>
            <button className={`dd-tab ${!showDos ? 'active dont' : ''}`} onClick={() => setShowDos(false)}>❌ Don'ts</button>
          </div>
          <ul className="dd-list">
            {(showDos ? DOS_DONTS.dos : DOS_DONTS.donts).map((item, i) => (
              <li key={i}>
                {showDos ? <FiCheckCircle className="icon-green" /> : <FiAlertCircle className="icon-red" />}
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
