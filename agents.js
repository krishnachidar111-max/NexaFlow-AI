// ═══════════════════════════════════════════════════════════
// agents.js — Agent Definitions for NexaFlow AI
// Each agent represents a department in the virtual company.
// ═══════════════════════════════════════════════════════════

const AGENTS = [
  {
    id: 'ceo',
    name: 'CEO Agent',
    role: 'Task Decomposition & Delegation',
    emoji: '👔',
    color: '#a78bfa',
    // Simulated outputs shown during execution
    outputs: [
      'Analyzing user objective and breaking into sub-tasks…',
      'Delegating workstreams to Research, Technical, Finance, and Risk teams…',
      'Task plan finalized — 4 parallel workstreams initiated.'
    ],
    // Min/max duration in ms for simulation
    duration: [1200, 1800],
    // Min/max confidence score
    confidence: [0.93, 0.98]
  },
  {
    id: 'research',
    name: 'Research Agent',
    role: 'Market Research & Data Collection',
    emoji: '🔍',
    color: '#3b82f6',
    outputs: [
      'Scanning 18 industry sources for market trends…',
      'Competitor landscape mapped — 5 key players identified…',
      'TAM/SAM/SOM analysis complete. Market growing at 28% CAGR.'
    ],
    duration: [2500, 3800],
    confidence: [0.82, 0.94],
    parallel: true
  },
  {
    id: 'technical',
    name: 'Technical Agent',
    role: 'System Architecture & Tech Stack',
    emoji: '💻',
    color: '#0ea5e9',
    outputs: [
      'Evaluating architecture patterns — microservices vs monolith…',
      'Recommending React + FastAPI + PostgreSQL stack…',
      'System architecture diagram drafted. CI/CD pipeline planned.'
    ],
    duration: [2800, 4000],
    confidence: [0.85, 0.96],
    parallel: true
  },
  {
    id: 'finance',
    name: 'Finance Agent',
    role: 'Budget Estimation & Revenue Model',
    emoji: '💰',
    color: '#14b8a6',
    outputs: [
      'Estimating development and infrastructure costs…',
      'Modeling SaaS pricing tiers — Free / Pro $29 / Enterprise custom…',
      'Phase 1 budget: $42,000. Break-even projected at Month 8.'
    ],
    duration: [2200, 3200],
    confidence: [0.80, 0.92],
    parallel: true
  },
  {
    id: 'risk',
    name: 'Risk Agent',
    role: 'Security, Legal & Compliance',
    emoji: '🛡️',
    color: '#ef4444',
    outputs: [
      'Scanning for regulatory requirements — GDPR, SOC2, CCPA…',
      'Identified 4 critical risks: data privacy, vendor lock-in, scaling, compliance…',
      'Mitigation strategies drafted. Risk severity: Medium-Low overall.'
    ],
    duration: [2000, 3000],
    confidence: [0.84, 0.95],
    parallel: true
  },
  {
    id: 'analyst',
    name: 'Analyst Agent',
    role: 'Data Synthesis & Insight Extraction',
    emoji: '📊',
    color: '#10b981',
    outputs: [
      'Cross-referencing Research and Technical outputs…',
      'Target audience segmented into 3 personas…',
      'Key insight: 67% of target users prefer mobile-first experience.'
    ],
    duration: [2000, 3000],
    confidence: [0.85, 0.95]
  },
  {
    id: 'strategy',
    name: 'Strategy Agent',
    role: 'Go-to-Market & Execution Plan',
    emoji: '♟️',
    color: '#f59e0b',
    outputs: [
      'Formulating 3-phase execution roadmap…',
      'Defining KPIs: MAU, CAC, LTV, churn rate, NPS…',
      'GTM strategy: Product-led growth + targeted content marketing.'
    ],
    duration: [2000, 2800],
    confidence: [0.86, 0.94]
  },
  {
    id: 'quality',
    name: 'Quality Agent',
    role: 'Validation & Confidence Scoring',
    emoji: '✅',
    color: '#84cc16',
    outputs: [
      'Running consistency checks across all agent outputs…',
      'Fact-verification: 94% of claims verified against sources…',
      'Hallucination detection: PASS. Bias check: PASS.'
    ],
    duration: [1200, 2000],
    confidence: [0.88, 0.97]
  },
  {
    id: 'report',
    name: 'Report Agent',
    role: 'Final Report Compilation',
    emoji: '📄',
    color: '#6366f1',
    outputs: [
      'Aggregating validated outputs from all departments…',
      'Formatting executive summary and section headers…',
      'Professional report compiled. Ready for delivery.'
    ],
    duration: [1500, 2200],
    confidence: [0.95, 0.99]
  }
];
