/* =====================================================================
   PROJECTS DATA CONTRACTS + CONTENT (single source of truth)
   Kept out of the component file so Fast Refresh only sees components.
   ===================================================================== */

export type ProjectCategory = 'all' | 'ai-agents' | 'full-stack' | 'data-tools'

export type TabKey = 'overview' | 'arch' | 'specs' | 'telemetry'

export interface ProjectData {
  id: string
  number: string
  emoji: string
  name: string
  category: ProjectCategory
  categoryLabel: string
  tagline: string
  description: string
  architecture: string
  tech: string[]
  stats: Record<string, string>
  github: string
  live: string | null
  cta?: boolean
}

/* =====================================================================
   DATA — SnapX first, then prior projects, then latest repos, + GitHub CTA
   ===================================================================== */
export const PROJECTS_DATA: ProjectData[] = [
  {
    id: 'snapx',
    number: '01',
    emoji: '🫰',
    name: 'SnapX',
    category: 'full-stack',
    categoryLabel: 'Chrome Extension · Video Calls',
    tagline: 'Snap your fingers to vanish into dust, embers or a portal',
    description:
      'SnapX is a Chrome extension for video calls. Snap your fingers in front of the camera (or press Alt+Shift+S) to vanish with a cinematic effect on Google Meet, Zoom, Microsoft Teams and X; snap again to reappear. Your mic mutes with you. Everything runs on your device — video and audio are never uploaded.',
    architecture:
      'On-device hand-snap detection → Vanish renderer (Dust / Ember / Glitch / Portal / Fade) → Camera replacement → Mic mute sync → Snap-back reassembly',
    tech: ['Chrome Extension', 'Web Audio', 'Canvas', 'On-device ML', 'Hotkeys'],
    stats: { 'Users': '100+ in first week', 'Vanish Styles': '5', 'Platforms': 'Meet / Zoom / Teams / X' },
    // SnapX ships as a Chrome Web Store extension; no public source repo.
    github: 'https://github.com/Venkata-Manoj',
    live: 'https://chromewebstore.google.com/detail/snapx/emoeecfkmmgpleilbpmnnmommhfakacb',
  },
  {
    id: 'videoreverse',
    number: '02',
    emoji: '🎬',
    name: 'videoreverse',
    category: 'ai-agents',
    categoryLabel: 'Video AI & Vision',
    tagline: 'Deconstruct videos into production-ready AI prompts',
    description:
      'Deconstruct any video into production-ready prompts for video AI models (Runway Gen-3, Google Veo, OpenAI Sora). Features frame analysis, motion vector estimation, and prompt reverse-engineering.',
    architecture:
      'Frame Decomposition → Optical Flow Extraction → Vision LLM Prompt Synthesis → Format Adapters (Runway/Veo/Sora)',
    tech: ['Python', 'CLI', 'Web UI', 'OpenCV', 'FFmpeg'],
    stats: { 'Test Suite': '28 tests', 'Model Target': 'Runway / Veo / Sora', 'Interface': 'CLI & Web UI' },
    github: 'https://github.com/Venkata-Manoj/videoreverse',
    live: null,
  },
  {
    id: 'ai-news-bot',
    number: '03',
    emoji: '🤖',
    name: 'AI-News-Bot',
    category: 'ai-agents',
    categoryLabel: 'Autonomous Multi-LLM Agent',
    tagline: 'Autonomous news intelligence with 6-LLM fallback chain',
    description:
      'Autonomous news intelligence system with a 6-LLM fallback chain. Scrapes 6 tier-1 tech news sources and delivers rich, formatted Telegram intelligence cards every 45 minutes.',
    architecture:
      'Scraper Pipeline → Deduplication Engine → 6-LLM Fallback Router → Telegram Formatter & Dispatcher',
    tech: ['Python', 'Multi-LLM', 'SQLite', 'Telegram Bot API', 'AsyncIO'],
    stats: { 'Dispatch Cadence': 'Every 45 min', 'LLM Resiliency': '6-Tier Fallback', 'Uptime': '99.9%' },
    github: 'https://github.com/Venkata-Manoj/AI-News-Bot',
    live: null,
  },
  {
    id: 'whatif',
    number: '04',
    emoji: '🔬',
    name: 'WhatIF',
    category: 'full-stack',
    categoryLabel: 'AI Component Safety Analyzer',
    tagline: 'AI-powered UI component analyzer & risk validator',
    description:
      'AI-powered UI component analyzer — paste any React/Vue/HTML component for instant security, a11y, and performance risk identification with exportable PDF audit reports.',
    architecture:
      'AST Parsing → Static Code Scan → Genkit LLM Heuristic Evaluation → Interactive Vulnerability Report',
    tech: ['TypeScript', 'Next.js 15', 'Firebase', 'Google Genkit', 'Tailwind CSS'],
    stats: { 'Rule Engine': '14 Heuristics', 'Report Output': 'PDF Export', 'Platform': 'Next.js 15 Live' },
    github: 'https://github.com/Venkata-Manoj/WhatIF',
    live: 'https://what-if-henna.vercel.app',
  },
  {
    id: 'web-crawl',
    number: '05',
    emoji: '🕷️',
    name: 'web-crawl',
    category: 'data-tools',
    categoryLabel: 'High-Performance Web Cloner',
    tagline: 'BFS website cloner with asset rewriting & Flask UI',
    description:
      'Autonomous website cloner with BFS crawling, asset downloading, link rewriting, full CLI tooling, and a Flask Web UI. Engineered with 52 exhaustive unit and integration tests.',
    architecture:
      'URL Normalizer → Concurrency Worker Pool → Link Relinker & Asset Serializer → Flask Dashboard',
    tech: ['Python', 'Flask', 'CLI', 'BeautifulSoup', 'Pytest'],
    stats: { 'Test Coverage': '52 Unit Tests', 'Traversal': 'BFS Concurrency', 'Tooling': 'CLI + Web GUI' },
    github: 'https://github.com/Venkata-Manoj/web-crawl',
    live: null,
  },
  {
    id: 'data-analysis',
    number: '06',
    emoji: '📊',
    name: 'data-analysis',
    category: 'data-tools',
    categoryLabel: 'Data Science & Predictive ML',
    tagline: '6 ML systems spanning NLP sentiment to time-series',
    description:
      'Suite of 6 production-grade ML algorithms: Customer Segmentation (K-Means/PCA), NLP Sentiment, House Price Regression, Wine Quality Random Forests, PM2.5 Time-Series Forecasting, and Topic Modeling.',
    architecture:
      'Feature Engineering → Data Preprocessing Pipeline → Cross-Validation Grid Search → Model Evaluation',
    tech: ['Python', 'Scikit-Learn', 'Pandas', 'XGBoost', 'Jupyter'],
    stats: { 'Models Suite': '6 ML Projects', 'Algorithms': 'PCA / XGB / K-Means', 'Analysis': 'Cross-Validated' },
    github: 'https://github.com/Venkata-Manoj/data-analysis',
    live: null,
  },
  {
    id: 'ideaforge-2k26',
    number: '07',
    emoji: '🎓',
    name: 'IdeaForge_2k26',
    category: 'full-stack',
    categoryLabel: 'Full-Stack Verification Platform',
    tagline: 'E-certificate generation platform with glassmorphism UI',
    description:
      'High-performance e-certificate issuance and verification platform with modern glassmorphism UI, real-time participant validation, and dynamic SVG/PDF credential generation.',
    architecture:
      'Client Validation → Node.js Auth & Verification Service → PDF Rendering Pipeline → Cloud Storage',
    tech: ['TypeScript', 'React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    stats: { 'Verification': 'Realtime SHA Check', 'Export': 'Vector PDF Engine', 'Design': 'Glassmorphic UI' },
    github: 'https://github.com/Venkata-Manoj/IdeaForge_2k26',
    live: 'https://ideaforge-2k26.vercel.app',
  },
  {
    id: 'tinyverify',
    number: '08',
    emoji: '🔎',
    name: 'tinyverify',
    category: 'ai-agents',
    categoryLabel: 'Compliance Verification',
    tagline: 'Verify people, contractors & companies against live official registries',
    description:
      'Verify people, contractors and companies against live official registries, with source links and change monitoring. Reads official sources, returns a structured record with a source link and checked_at timestamp, and can watch a record for changes. Never invents a record; unclear or unchecked results are reported honestly. Built on TinyFish Search, Fetch, Agent and Monitor.',
    architecture:
      'TinyFish Search → Official Registry Fetch → TinyFish Agent (fallback) → Snapshot Diffing → TinyFish Monitor → Source-Linked Record',
    tech: ['JavaScript', 'Node.js', 'TinyFish', 'Vercel', 'KV'],
    stats: { 'Record Types': 'business / contractor / health', 'Sources': 'Official registries', 'Monitoring': 'Change watches' },
    github: 'https://github.com/Venkata-Manoj/tinyverify',
    live: 'https://tinyverify.vercel.app',
  },
  {
    id: 'mrscan',
    number: '09',
    emoji: '🛰️',
    name: 'mrscan',
    category: 'data-tools',
    categoryLabel: 'Network Security Scanner',
    tagline: 'Automated network service enumeration & security reporting',
    description:
      'Mr. Scan is a cross-platform desktop app that automates network security assessment: configure targets, scan open ports & service versions (Nmap when installed, built-in socket scanner otherwise), classify findings with severity + version-aware CVE matching against NVD, visualize topology, schedule scans, and export PDF/HTML/CSV/JSON reports.',
    architecture:
      'Target Config → Nmap / Built-in Socket Scan → Service Banner Parse → Severity + NVD CVE Match → SQLite History → Report Export',
    tech: ['Python', 'PySide6', 'SQLite', 'Nmap', 'NVD'],
    stats: { 'Platforms': 'Win / macOS / Linux', 'Reports': 'PDF / HTML / CSV / JSON', 'Scanner': 'Nmap + built-in' },
    github: 'https://github.com/Venkata-Manoj/mrscan',
    live: null,
  },
  {
    id: 'transcribo',
    number: '10',
    emoji: '🎙️',
    name: 'transcribo',
    category: 'ai-agents',
    categoryLabel: 'Local-First AI Audio',
    tagline: 'Transcribe, summarize, explain in Telugu & export',
    description:
      'Transcribo is a local-first AI audio pipeline: transcribe, summarize, explain in Telugu, and export (TXT/DOCX/PDF) with Groq Whisper + LLM.',
    architecture:
      'Audio Ingest → Groq Whisper → LLM Summary → Telugu Explanation → TXT / DOCX / PDF Export',
    tech: ['Python', 'Groq', 'Whisper', 'LLM', 'Telugu'],
    stats: { 'Local-First': 'On-device pipeline', 'Export': 'TXT / DOCX / PDF', 'Languages': 'Telugu explain' },
    github: 'https://github.com/Venkata-Manoj/transcribo',
    live: null,
  },
  {
    id: 'github-more',
    number: '11',
    emoji: '📦',
    name: 'Explore More on GitHub',
    category: 'all',
    categoryLabel: 'Open Source Ecosystem',
    tagline: '37+ Repositories & Open Source Contributions',
    description:
      'Discover all my open-source tools, machine learning experiments, CLI utilities, and production codebases. From computer vision models to cloud automation and multi-agent systems.',
    architecture:
      'Continuous Development → CI/CD Automated Pipelines → Open Source Releases → Semantic Versioning',
    tech: ['GitHub', 'Git', 'Open Source', 'CI/CD', 'Docker'],
    stats: { 'Public Repos': '37+ Projects', 'Focus Areas': 'AI, ML, Full-Stack', 'License': 'MIT / Open Source' },
    github: 'https://github.com/Venkata-Manoj',
    live: null,
    cta: true,
  },
]

/* =====================================================================
   Category filters — counts derived from data, never hardcoded
   ===================================================================== */
const REAL_PROJECTS = PROJECTS_DATA.filter((p) => !p.cta)

function countCategory(category: ProjectCategory): number {
  return REAL_PROJECTS.filter((p) => p.category === category).length
}

export const FILTER_CATEGORIES: { key: ProjectCategory; label: string }[] = [
  { key: 'all', label: `All Systems (${REAL_PROJECTS.length})` },
  { key: 'ai-agents', label: `AI & Agents (${countCategory('ai-agents')})` },
  { key: 'full-stack', label: `Full-Stack (${countCategory('full-stack')})` },
  { key: 'data-tools', label: `Data & Tools (${countCategory('data-tools')})` },
]

export function filterProjects(selectedFilter: ProjectCategory): ProjectData[] {
  return REAL_PROJECTS.filter((p) => selectedFilter === 'all' || p.category === selectedFilter)
}
