// Enhanced ATS Resume Analysis Engine

const REQUIRED_SECTIONS = [
  { name: 'Contact Information', keywords: ['email', 'phone', 'linkedin', 'github', 'address', 'contact', 'mobile', '@'], weight: 5 },
  { name: 'Education', keywords: ['education', 'university', 'college', 'degree', 'bachelor', 'master', 'mca', 'bca', 'b.tech', 'm.tech', 'cgpa', 'gpa', 'percentage'], weight: 5 },
  { name: 'Experience', keywords: ['experience', 'work', 'internship', 'intern', 'company', 'role', 'position', 'worked', 'employed'], weight: 5 },
  { name: 'Skills', keywords: ['skills', 'technical skills', 'technologies', 'tools', 'programming', 'languages', 'frameworks'], weight: 5 },
  { name: 'Projects', keywords: ['project', 'projects', 'developed', 'built', 'created', 'implemented', 'designed'], weight: 5 },
  { name: 'Summary/Objective', keywords: ['summary', 'objective', 'about', 'profile', 'overview', 'career objective'], weight: 5 },
];

const TECH_KEYWORDS = {
  languages: ['javascript', 'python', 'java', 'c++', 'c#', 'typescript', 'php', 'ruby', 'go', 'rust', 'kotlin', 'swift', 'sql', 'html', 'css', 'c'],
  frameworks: ['react', 'angular', 'vue', 'node', 'express', 'django', 'flask', 'spring', 'next.js', 'nest.js', '.net', 'laravel', 'bootstrap', 'tailwind'],
  databases: ['mysql', 'postgresql', 'mongodb', 'redis', 'firebase', 'oracle', 'sqlite', 'dynamodb', 'cassandra'],
  tools: ['git', 'docker', 'kubernetes', 'aws', 'azure', 'gcp', 'jenkins', 'ci/cd', 'jira', 'figma', 'postman', 'linux', 'nginx'],
  concepts: ['rest api', 'microservices', 'agile', 'scrum', 'oop', 'data structures', 'algorithms', 'machine learning', 'ai', 'cloud computing', 'devops'],
};

const ACTION_VERBS = ['developed', 'built', 'created', 'designed', 'implemented', 'managed', 'led', 'improved', 'optimized', 'achieved', 'delivered', 'launched', 'automated', 'reduced', 'increased', 'collaborated', 'analyzed', 'resolved', 'integrated', 'deployed', 'architected', 'mentored', 'streamlined'];

const WEAK_WORDS = ['responsible for', 'helped', 'assisted', 'worked on', 'involved in', 'participated', 'duties included', 'tasked with'];

const GRAMMAR_ISSUES = [
  { pattern: /\bi\b(?!['.])/g, msg: 'Lowercase "i" should be capitalized to "I"', fix: 'Capitalize "i" to "I"', severity: 'medium' },
  { pattern: /\s{2,}/g, msg: 'Multiple consecutive spaces detected', fix: 'Use single spaces between words', severity: 'low' },
  { pattern: /[.]{2,}/g, msg: 'Multiple periods detected (not ellipsis)', fix: 'Use proper punctuation', severity: 'low' },
  { pattern: /\b(very|really|basically|actually|just)\b/gi, msg: 'Filler words detected', fix: 'Remove filler words for more impactful writing', severity: 'low' },
  { pattern: /(!{2,}|\?{2,})/g, msg: 'Excessive punctuation detected', fix: 'Use single punctuation marks', severity: 'medium' },
];

const BUZZWORDS_TO_AVOID = ['synergy', 'leverage', 'paradigm', 'bandwidth', 'circle back', 'deep dive', 'move the needle', 'think outside the box', 'go-getter', 'team player', 'hard worker', 'self-starter', 'detail-oriented', 'results-driven'];

export function analyzeResume(text) {
  const lower = text.toLowerCase();
  const words = lower.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);

  const sections = analyzeSections(lower);
  const keywords = analyzeKeywords(lower);
  const formatting = analyzeFormatting(text, wordCount);
  const strengths = findStrengths(lower, text, wordCount);
  const weaknesses = findWeaknesses(lower, text, wordCount);
  const suggestions = generateSuggestions(lower, text, sections, keywords, wordCount);
  const issues = findDetailedIssues(text, lower, wordCount, sentences);
  const readability = calculateReadability(text, words, sentences);
  const grammarIssues = checkGrammar(text);

  const sectionScore = (sections.found.length / REQUIRED_SECTIONS.length) * 30;
  const keywordScore = Math.min(keywords.totalFound / 10, 1) * 25;
  const formattingScore = formatting.score * 25;
  const contentScore = calculateContentScore(lower, wordCount) * 20;
  const atsScore = Math.round(sectionScore + keywordScore + formattingScore + contentScore);

  return {
    atsScore: Math.min(atsScore, 100),
    sections,
    keywords,
    formatting,
    strengths,
    weaknesses,
    suggestions,
    issues,
    readability,
    grammarIssues,
    wordCount,
    sentenceCount: sentences.length,
    scoreBreakdown: {
      sections: Math.round(sectionScore),
      keywords: Math.round(keywordScore),
      formatting: Math.round(formattingScore),
      content: Math.round(contentScore),
    },
  };
}

function analyzeSections(text) {
  const found = [], missing = [];
  REQUIRED_SECTIONS.forEach(section => {
    const hasSection = section.keywords.some(kw => text.includes(kw));
    (hasSection ? found : missing).push(section.name);
  });
  return { found, missing };
}

function analyzeKeywords(text) {
  const result = {};
  let totalFound = 0;
  Object.entries(TECH_KEYWORDS).forEach(([category, words]) => {
    const found = words.filter(w => text.includes(w));
    result[category] = { found, total: words.length };
    totalFound += found.length;
  });
  return { categories: result, totalFound };
}

function analyzeFormatting(text, wordCount) {
  const issues = [];
  let score = 1;

  if (wordCount < 150) { issues.push('Resume is too short (less than 150 words)'); score -= 0.3; }
  else if (wordCount > 1000) { issues.push('Resume is too long (over 1000 words). Keep it concise'); score -= 0.15; }

  if (!text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)) { issues.push('No email address detected'); score -= 0.15; }
  if (!text.match(/(\+?\d[\d\s-]{8,}\d)/)) { issues.push('No phone number detected'); score -= 0.1; }
  if (!text.toLowerCase().includes('linkedin')) { issues.push('No LinkedIn profile link found'); score -= 0.05; }
  if (!text.toLowerCase().includes('github')) { issues.push('No GitHub profile link found'); score -= 0.05; }

  const hasNumbers = text.match(/\d+%|\d+\+|\$\d+|\d+ (users|clients|projects|team|members)/gi);
  if (!hasNumbers) { issues.push('No quantifiable achievements found (use numbers/metrics)'); score -= 0.15; }

  return { issues, score: Math.max(score, 0) };
}

function calculateContentScore(text, wordCount) {
  let score = 0.5;
  const actionVerbCount = ACTION_VERBS.filter(v => text.includes(v)).length;
  score += Math.min(actionVerbCount / 8, 0.25);
  const weakWordCount = WEAK_WORDS.filter(w => text.includes(w)).length;
  score -= weakWordCount * 0.05;
  if (wordCount >= 200 && wordCount <= 800) score += 0.15;
  if (text.match(/\d+%|\d+\+/g)) score += 0.1;
  return Math.max(Math.min(score, 1), 0);
}

function calculateReadability(text, words, sentences) {
  const avgWordsPerSentence = words.length / Math.max(sentences.length, 1);
  const syllableCount = words.reduce((sum, w) => sum + countSyllables(w), 0);
  const avgSyllablesPerWord = syllableCount / Math.max(words.length, 1);

  // Flesch Reading Ease (simplified)
  const fleschScore = Math.round(206.835 - (1.015 * avgWordsPerSentence) - (84.6 * avgSyllablesPerWord));
  const clampedScore = Math.max(0, Math.min(100, fleschScore));

  let level, color;
  if (clampedScore >= 60) { level = 'Easy to Read'; color = '#10b981'; }
  else if (clampedScore >= 40) { level = 'Moderate'; color = '#f59e0b'; }
  else { level = 'Difficult'; color = '#ef4444'; }

  return {
    score: clampedScore,
    level,
    color,
    avgWordsPerSentence: Math.round(avgWordsPerSentence * 10) / 10,
    avgSyllablesPerWord: Math.round(avgSyllablesPerWord * 10) / 10,
  };
}

function countSyllables(word) {
  word = word.toLowerCase().replace(/[^a-z]/g, '');
  if (word.length <= 2) return 1;
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
  word = word.replace(/^y/, '');
  const matches = word.match(/[aeiouy]{1,2}/g);
  return matches ? matches.length : 1;
}

function checkGrammar(text) {
  const issues = [];
  GRAMMAR_ISSUES.forEach(({ pattern, msg, fix, severity }) => {
    const matches = text.match(pattern);
    if (matches && matches.length > 0) {
      issues.push({ message: msg, fix, count: matches.length, severity });
    }
  });

  // Check for buzzwords
  const lower = text.toLowerCase();
  const foundBuzzwords = BUZZWORDS_TO_AVOID.filter(b => lower.includes(b));
  if (foundBuzzwords.length > 0) {
    issues.push({
      message: `Overused buzzwords detected: "${foundBuzzwords.join('", "')}"`,
      fix: 'Replace with specific, measurable achievements',
      count: foundBuzzwords.length,
      severity: 'medium',
    });
  }

  // Check for first person
  const firstPerson = text.match(/\b(I |my |me |myself)\b/gi);
  if (firstPerson && firstPerson.length > 2) {
    issues.push({
      message: `First person pronouns used ${firstPerson.length} times`,
      fix: 'Remove "I", "my", "me" — use implied first person (e.g., "Developed..." not "I developed...")',
      count: firstPerson.length,
      severity: 'medium',
    });
  }

  return issues;
}

function findDetailedIssues(text, lower, wordCount, sentences) {
  const issues = [];

  // Contact Issues
  if (!text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)) {
    issues.push({ category: 'Contact', title: 'Missing Email Address', description: 'No professional email address found. This is critical — recruiters need to contact you.', severity: 'critical', fix: 'Add your professional email (preferably firstname.lastname@gmail.com)' });
  }
  if (!text.match(/(\+?\d[\d\s-]{8,}\d)/)) {
    issues.push({ category: 'Contact', title: 'Missing Phone Number', description: 'No phone number detected in your resume.', severity: 'high', fix: 'Add your phone number with country code (e.g., +91 98765 43210)' });
  }
  if (!lower.includes('linkedin')) {
    issues.push({ category: 'Contact', title: 'No LinkedIn Profile', description: '87% of recruiters use LinkedIn. Missing it is a missed opportunity.', severity: 'medium', fix: 'Add your LinkedIn URL (customize it: linkedin.com/in/yourname)' });
  }
  if (!lower.includes('github') && !lower.includes('portfolio')) {
    issues.push({ category: 'Contact', title: 'No Portfolio/GitHub', description: 'For tech roles, a GitHub profile or portfolio link is almost essential.', severity: 'medium', fix: 'Add your GitHub URL or portfolio website link' });
  }

  // Content Issues
  if (wordCount < 150) {
    issues.push({ category: 'Content', title: 'Resume Too Short', description: `Only ${wordCount} words detected. Most effective resumes have 300-700 words.`, severity: 'critical', fix: 'Add more details about your education, projects, skills, and experience' });
  } else if (wordCount > 1000) {
    issues.push({ category: 'Content', title: 'Resume Too Long', description: `${wordCount} words is too long. Recruiters spend only 6-7 seconds on initial scan.`, severity: 'medium', fix: 'Trim to 1-2 pages. Remove irrelevant details and keep only impactful content' });
  }

  if (!text.match(/\d+%|\d+\+|\$\d+/g)) {
    issues.push({ category: 'Impact', title: 'No Quantifiable Achievements', description: 'Resumes with numbers get 40% more callbacks. No metrics found in yours.', severity: 'high', fix: 'Add numbers: "Improved performance by 40%", "Served 1000+ users", "Led team of 5"' });
  }

  // Language Issues
  const weakWordsFound = WEAK_WORDS.filter(w => lower.includes(w));
  if (weakWordsFound.length > 0) {
    issues.push({ category: 'Language', title: 'Weak/Passive Language Detected', description: `Found ${weakWordsFound.length} weak phrases: "${weakWordsFound.join('", "')}"`, severity: 'high', fix: 'Replace with strong action verbs: "Developed", "Implemented", "Led", "Optimized", "Delivered"' });
  }

  const actionVerbs = ACTION_VERBS.filter(v => lower.includes(v));
  if (actionVerbs.length < 3) {
    issues.push({ category: 'Language', title: 'Few Action Verbs', description: `Only ${actionVerbs.length} action verbs found. Strong resumes use 8-15 different action verbs.`, severity: 'medium', fix: 'Start bullet points with: Developed, Built, Designed, Implemented, Optimized, Managed, Led, Delivered' });
  }

  // ATS Issues
  const missingSections = REQUIRED_SECTIONS.filter(s => !s.keywords.some(kw => lower.includes(kw)));
  if (missingSections.length > 0) {
    issues.push({ category: 'ATS', title: `${missingSections.length} Missing Section(s)`, description: `Missing: ${missingSections.map(s => s.name).join(', ')}. ATS systems look for standard sections.`, severity: missingSections.length > 2 ? 'critical' : 'high', fix: `Add these sections with clear headings: ${missingSections.map(s => s.name).join(', ')}` });
  }

  const techCount = Object.values(TECH_KEYWORDS).flatMap(arr => arr).filter(k => lower.includes(k)).length;
  if (techCount < 5) {
    issues.push({ category: 'ATS', title: 'Low Keyword Density', description: `Only ${techCount} technical keywords found. ATS systems match keywords from job descriptions.`, severity: 'high', fix: 'Add relevant technical skills, tools, and technologies mentioned in job descriptions' });
  }

  // Formatting Issues
  if (text.match(/[A-Z]{20,}/)) {
    issues.push({ category: 'Formatting', title: 'Excessive Capitalization', description: 'Long stretches of ALL CAPS detected. This looks unprofessional and is harder to read.', severity: 'low', fix: 'Use Title Case for headings instead of ALL CAPS' });
  }

  const longSentences = sentences.filter(s => s.split(/\s+/).length > 30);
  if (longSentences.length > 0) {
    issues.push({ category: 'Readability', title: 'Long Sentences Detected', description: `${longSentences.length} sentence(s) have more than 30 words. This hurts readability.`, severity: 'low', fix: 'Break long sentences into shorter, punchier bullet points' });
  }

  // Sort by severity
  const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
  return issues.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
}

function findStrengths(lower, text, wordCount) {
  const strengths = [];
  const actionVerbs = ACTION_VERBS.filter(v => lower.includes(v));
  if (actionVerbs.length >= 3) strengths.push({ title: 'Strong Action Verbs', detail: `Uses powerful verbs: ${actionVerbs.slice(0, 5).join(', ')}`, icon: '💪' });

  const techCount = Object.values(TECH_KEYWORDS).flatMap(arr => arr).filter(k => lower.includes(k)).length;
  if (techCount >= 5) strengths.push({ title: 'Good Technical Keywords', detail: `${techCount} technical skills detected — great for ATS`, icon: '🎯' });
  if (techCount >= 10) strengths.push({ title: 'Excellent Keyword Coverage', detail: `${techCount} keywords is impressive! Your resume will rank well in ATS`, icon: '🏆' });

  if (text.match(/\d+%|\d+\+/g)) strengths.push({ title: 'Quantifiable Achievements', detail: 'Includes measurable results which recruiters love', icon: '📊' });
  if (lower.includes('linkedin')) strengths.push({ title: 'LinkedIn Profile Included', detail: 'Professional networking presence shown', icon: '🔗' });
  if (lower.includes('github')) strengths.push({ title: 'GitHub Profile Included', detail: 'Shows coding portfolio and open-source contributions', icon: '💻' });
  if (wordCount >= 200 && wordCount <= 700) strengths.push({ title: 'Good Resume Length', detail: `${wordCount} words — well within the ideal range`, icon: '📏' });
  if (lower.includes('certification') || lower.includes('certified')) strengths.push({ title: 'Certifications Listed', detail: 'Professional certifications add credibility', icon: '🏅' });
  if (lower.includes('award') || lower.includes('achievement') || lower.includes('honor')) strengths.push({ title: 'Awards/Achievements Mentioned', detail: 'Showcasing achievements sets you apart', icon: '🌟' });

  const foundSections = REQUIRED_SECTIONS.filter(s => s.keywords.some(kw => lower.includes(kw)));
  if (foundSections.length >= 5) strengths.push({ title: 'Well-Structured Resume', detail: `${foundSections.length}/${REQUIRED_SECTIONS.length} key sections present`, icon: '✅' });

  if (strengths.length === 0) strengths.push({ title: 'Resume Uploaded', detail: 'Good start! Follow the suggestions below to improve your score', icon: '🚀' });
  return strengths;
}

function findWeaknesses(lower, text, wordCount) {
  const weaknesses = [];
  const weakWordsFound = WEAK_WORDS.filter(w => lower.includes(w));
  if (weakWordsFound.length > 0) weaknesses.push({ title: 'Weak/Passive Language', detail: `Avoid: "${weakWordsFound.join('", "')}" — use action verbs instead`, severity: 'high' });

  if (wordCount < 150) weaknesses.push({ title: 'Too Short', detail: 'Resume has very little content. Add more details about your experience and skills', severity: 'high' });
  if (wordCount > 1000) weaknesses.push({ title: 'Too Long', detail: 'Resume is too lengthy. Keep it to 1-2 pages for better readability', severity: 'medium' });

  if (!text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)) weaknesses.push({ title: 'Missing Email', detail: 'No email address found — essential for contact', severity: 'high' });
  if (!text.match(/\d+%|\d+\+|\$\d+/g)) weaknesses.push({ title: 'No Metrics/Numbers', detail: 'Add quantifiable achievements (e.g., "Improved performance by 40%")', severity: 'medium' });

  const missingSections = REQUIRED_SECTIONS.filter(s => !s.keywords.some(kw => lower.includes(kw)));
  missingSections.forEach(s => weaknesses.push({ title: `Missing: ${s.name}`, detail: `Add a "${s.name}" section to improve ATS compatibility`, severity: s.name === 'Skills' || s.name === 'Education' ? 'high' : 'medium' }));

  const techCount = Object.values(TECH_KEYWORDS).flatMap(arr => arr).filter(k => lower.includes(k)).length;
  if (techCount < 3) weaknesses.push({ title: 'Low Technical Keywords', detail: 'Add more technical skills relevant to your target role', severity: 'high' });

  return weaknesses;
}

function generateSuggestions(lower, text, sections, keywords, wordCount) {
  const suggestions = [];

  sections.missing.forEach(s => suggestions.push({ category: 'Structure', text: `Add a "${s}" section to your resume`, priority: 'high' }));

  if (!text.match(/\d+%|\d+\+|\$\d+/g)) suggestions.push({ category: 'Impact', text: 'Add numbers and metrics to your achievements (e.g., "Reduced load time by 50%", "Managed team of 5")', priority: 'high' });

  const weakWordsFound = WEAK_WORDS.filter(w => lower.includes(w));
  weakWordsFound.forEach(w => suggestions.push({ category: 'Language', text: `Replace "${w}" with a strong action verb like "developed", "implemented", or "led"`, priority: 'medium' }));

  Object.entries(keywords.categories).forEach(([cat, data]) => {
    if (data.found.length === 0) suggestions.push({ category: 'Keywords', text: `Add ${cat} keywords (e.g., ${TECH_KEYWORDS[cat].slice(0, 3).join(', ')})`, priority: 'medium' });
  });

  if (!lower.includes('linkedin')) suggestions.push({ category: 'Contact', text: 'Add your LinkedIn profile URL', priority: 'low' });
  if (!lower.includes('github')) suggestions.push({ category: 'Contact', text: 'Add your GitHub profile URL to showcase your projects', priority: 'low' });
  if (wordCount < 200) suggestions.push({ category: 'Content', text: 'Expand your resume with more details about projects, skills, and experience', priority: 'high' });
  if (!lower.includes('certification') && !lower.includes('certified')) suggestions.push({ category: 'Content', text: 'Consider adding relevant certifications (AWS, Google, etc.)', priority: 'low' });

  return suggestions.sort((a, b) => { const p = { high: 0, medium: 1, low: 2 }; return p[a.priority] - p[b.priority]; });
}
