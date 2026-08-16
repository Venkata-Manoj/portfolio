import { useState, useId } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ExternalLink, GitBranch, Cpu, Activity, Info, Github } from 'lucide-react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

/* =====================================================================
   TYPES & DATA CONTRACTS
   ===================================================================== */

export type ProjectCategory = 'all' | 'ai-agents' | 'full-stack' | 'rag-search' | 'systems-rl' | 'data-tools'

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
   DATA — Exactly 8 Primary Projects + 1 Final GitHub CTA Card (9 Total)
   ===================================================================== */
export const PROJECTS_DATA: ProjectData[] = [
  {
    id: 'videoreverse',
    number: '01',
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
    number: '02',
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
    number: '03',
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
    id: 'capstone-forage',
    number: '04',
    emoji: '📄',
    name: 'Capstone-Forage',
    category: 'rag-search',
    categoryLabel: 'RAG Document Intelligence',
    tagline: 'RAG-powered institutional report generator',
    description:
      'RAG-powered report generator — ingests PDFs, DOCX, and images to produce institution-compliant capstone reports via FAISS vector indexing and local Ollama inference with OCR extraction.',
    architecture:
      'Document Ingestion → OCR/Parser → Chunking & Embedding → FAISS Vector Store → Structured LLM Synthesis',
    tech: ['Python', 'FastAPI', 'FAISS', 'Ollama', 'Tesseract OCR', 'LangChain'],
    stats: { 'Vector Engine': 'FAISS Index', 'Inference': 'Local Ollama', 'Ingestion': 'PDF/DOCX/OCR' },
    github: 'https://github.com/Venkata-Manoj/Capstone-Forage',
    live: null,
  },
  {
    id: 'resilience-ops',
    number: '05',
    emoji: '🛡️',
    name: 'Resilience-Ops-Env',
    category: 'systems-rl',
    categoryLabel: 'Reinforcement Learning Environment',
    tagline: 'Gym-style RL environment for IT incident response',
    description:
      'Gym-style Reinforcement Learning environment for IT incident response. Autonomous agents learn triage, root cause diagnosis, and automated recovery across progressive difficulty levels.',
    architecture:
      'State Space Generator → Fault Injection Engine → Reward Function Calculator → Action Dispatcher',
    tech: ['Python', 'PyTorch', 'OpenAI Gym', 'SimPy', 'NumPy'],
    stats: { 'Difficulty Levels': '5 Tiers', 'RL Agent Models': 'PPO / DQN', 'Framework': 'Gymnasium' },
    github: 'https://github.com/Venkata-Manoj/Resilience-Ops-Env',
    live: null,
  },
  {
    id: 'web-crawl',
    number: '06',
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
    number: '07',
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
    number: '08',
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
    id: 'github-more',
    number: '09',
    emoji: '📦',
    name: 'Explore More on GitHub',
    category: 'all',
    categoryLabel: 'Open Source Ecosystem',
    tagline: '27+ Repositories & Open Source Contributions',
    description:
      'Discover all my open-source tools, machine learning experiments, CLI utilities, and production codebases. From computer vision models to cloud automation and multi-agent systems.',
    architecture:
      'Continuous Development → CI/CD Automated Pipelines → Open Source Releases → Semantic Versioning',
    tech: ['GitHub', 'Git', 'Open Source', 'CI/CD', 'Docker'],
    stats: { 'Public Repos': '27+ Projects', 'Focus Areas': 'AI, ML, Full-Stack', 'License': 'MIT / Open Source' },
    github: 'https://github.com/Venkata-Manoj',
    live: null,
    cta: true,
  },
]

const FILTER_CATEGORIES: { key: ProjectCategory; label: string }[] = [
  { key: 'all', label: 'All Systems (9)' },
  { key: 'ai-agents', label: 'AI & Agents (2)' },
  { key: 'full-stack', label: 'Full-Stack (2)' },
  { key: 'rag-search', label: 'RAG & Search (1)' },
  { key: 'systems-rl', label: 'Systems & RL (1)' },
  { key: 'data-tools', label: 'Data & Tools (2)' },
]

/* =====================================================================
   COMPONENT: ProjectsSection (Cybernetic Command Center)
   ===================================================================== */
export default function ProjectsSection() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [selectedFilter, setSelectedFilter] = useState<ProjectCategory>('all')
  const [activeTabs, setActiveTabs] = useState<Record<string, TabKey>>({})
  const headingId = useId()

  const handleTabChange = (projectId: string, tab: TabKey) => {
    setActiveTabs((prev) => ({ ...prev, [projectId]: tab }))
  }

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (selectedFilter === 'all') return true
    if (p.cta) return true // always show GitHub CTA card
    return p.category === selectedFilter
  })

  return (
    <section
      id="projects"
      aria-labelledby={headingId}
      className="relative w-full py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0A0908] text-white"
    >
      {/* Background ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background:
            'radial-gradient(ellipse at 50% 15%, rgba(212, 165, 116, 0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(166, 124, 82, 0.12) 0%, transparent 50%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 15 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-widest text-[#D4A574] bg-[#D4A574]/10 border border-[#D4A574]/30 uppercase mb-4"
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Interactive Telemetry Deck</span>
          </motion.div>

          <motion.h2
            id={headingId}
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-['Kanit',sans-serif]"
          >
            FEATURED PROJECTS
          </motion.h2>

          <motion.div
            initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
            whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-24 h-1 bg-gradient-to-r from-[#D4A574] to-[#A67C52] mx-auto mt-4 mb-5 rounded-full"
          />

          <motion.p
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 15 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-base sm:text-lg text-[#EDE7D9]/80 font-light leading-relaxed"
          >
            Inspect deep architectural pipelines, tech telemetry, and live metrics for every system directly in-card.
          </motion.p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {FILTER_CATEGORIES.map((cat) => {
            const isActive = selectedFilter === cat.key
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedFilter(cat.key)}
                className={`px-4 py-2 rounded-full font-mono text-xs sm:text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A574] ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D4A574] to-[#A67C52] text-[#0C0C0C] font-bold shadow-[0_4px_20px_rgba(212,165,116,0.35)]'
                    : 'bg-[#181512]/80 text-[#EDE7D9]/70 border border-[#D4A574]/20 hover:border-[#D4A574]/50 hover:text-white hover:bg-[#201C18]'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Command Center 3x3 Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => {
              const currentTab: TabKey = activeTabs[p.id] || 'overview'

              // Special handling for the 9th GitHub CTA Card
              if (p.cta) {
                return (
                  <motion.div
                    key={p.id}
                    layout
                    initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                    animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35 }}
                    className="relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#241F1A]/95 via-[#181512]/98 to-[#0E0D0B] border-2 border-[#D4A574]/50 shadow-[0_20px_50px_-15px_rgba(212,165,116,0.2)] hover:border-[#D4A574] hover:shadow-[0_25px_60px_-10px_rgba(212,165,116,0.35)] transition-all duration-300 group"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#D4A574]/20 text-[#D4A574] border border-[#D4A574]/40">
                          {p.emoji} {p.categoryLabel}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#D4A574]">#{p.number}</span>
                      </div>

                      <h3 className="text-2xl font-bold font-['Kanit',sans-serif] text-white group-hover:text-[#D4A574] transition-colors mb-2">
                        {p.name}
                      </h3>

                      <div className="font-mono text-xs text-[#D4A574] font-medium mb-4">
                        {p.tagline}
                      </div>

                      <p className="text-sm text-[#EDE7D9]/80 leading-relaxed mb-6 font-light">
                        {p.description}
                      </p>

                      {/* Mini Telemetry Highlights */}
                      <div className="space-y-2 bg-[#0C0B0A]/80 border border-[#D4A574]/20 rounded-xl p-3.5 mb-6">
                        {Object.entries(p.stats).map(([k, v]) => (
                          <div key={k} className="flex justify-between text-xs font-mono">
                            <span className="text-[#EDE7D9]/60">{k}:</span>
                            <span className="text-[#D4A574] font-semibold">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#D4A574]/20">
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-mono text-sm font-bold bg-gradient-to-r from-[#D4A574] to-[#A67C52] text-[#0C0C0C] hover:brightness-110 shadow-[0_4px_15px_rgba(212,165,116,0.3)] transition-all duration-200"
                      >
                        <Github className="w-4 h-4" />
                        <span>Visit GitHub Profile</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </motion.div>
                )
              }

              // Standard Project Command Card
              return (
                <motion.div
                  key={p.id}
                  layout
                  initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#1C1814]/90 via-[#13110F]/95 to-[#0B0A09] border border-[#D4A574]/20 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] hover:border-[#D4A574]/60 hover:shadow-[0_20px_50px_-10px_rgba(212,165,116,0.18)] hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div>
                    {/* Card Top Metadata */}
                    <div className="flex justify-between items-center mb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-[#D4A574]/10 text-[#D4A574] border border-[#D4A574]/25">
                        {p.emoji} {p.categoryLabel}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#D4A574]/80">#{p.number}</span>
                    </div>

                    {/* Title & Tagline */}
                    <h3 className="text-xl sm:text-2xl font-bold font-['Kanit',sans-serif] text-white group-hover:text-[#D4A574] transition-colors mb-1">
                      {p.name}
                    </h3>
                    <div className="font-mono text-xs text-[#D4A574] font-medium mb-3 line-clamp-1">
                      {p.tagline}
                    </div>

                    {/* In-Card Sub-Tabs Toolbar */}
                    <div className="flex items-center gap-1 p-1 bg-[#0A0908]/90 border border-[#D4A574]/15 rounded-full mb-4 overflow-x-auto scrollbar-none">
                      <button
                        type="button"
                        onClick={() => handleTabChange(p.id, 'overview')}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[11px] font-medium transition-all whitespace-nowrap ${
                          currentTab === 'overview'
                            ? 'bg-[#D4A574]/25 text-[#D4A574] font-semibold'
                            : 'text-[#EDE7D9]/60 hover:text-white'
                        }`}
                      >
                        <Info className="w-3 h-3" />
                        <span>Overview</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleTabChange(p.id, 'arch')}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[11px] font-medium transition-all whitespace-nowrap ${
                          currentTab === 'arch'
                            ? 'bg-[#D4A574]/25 text-[#D4A574] font-semibold'
                            : 'text-[#EDE7D9]/60 hover:text-white'
                        }`}
                      >
                        <GitBranch className="w-3 h-3" />
                        <span>Pipeline</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleTabChange(p.id, 'specs')}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[11px] font-medium transition-all whitespace-nowrap ${
                          currentTab === 'specs'
                            ? 'bg-[#D4A574]/25 text-[#D4A574] font-semibold'
                            : 'text-[#EDE7D9]/60 hover:text-white'
                        }`}
                      >
                        <Cpu className="w-3 h-3" />
                        <span>Tech Specs</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleTabChange(p.id, 'telemetry')}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[11px] font-medium transition-all whitespace-nowrap ${
                          currentTab === 'telemetry'
                            ? 'bg-[#D4A574]/25 text-[#D4A574] font-semibold'
                            : 'text-[#EDE7D9]/60 hover:text-white'
                        }`}
                      >
                        <Activity className="w-3 h-3" />
                        <span>Telemetry</span>
                      </button>
                    </div>

                    {/* Tab Body Content */}
                    <div className="min-h-[110px] text-xs sm:text-sm text-[#EDE7D9]/80 font-light leading-relaxed mb-4">
                      {currentTab === 'overview' && (
                        <p className="line-clamp-4">{p.description}</p>
                      )}

                      {currentTab === 'arch' && (
                        <div className="p-3 bg-[#0C0B0A]/90 border border-[#D4A574]/20 rounded-xl font-mono text-xs text-[#D4A574] leading-relaxed">
                          <span className="text-[#EDE7D9]/50 block text-[10px] uppercase mb-1">Architecture Flow</span>
                          {p.architecture}
                        </div>
                      )}

                      {currentTab === 'specs' && (
                        <div>
                          <span className="text-[#EDE7D9]/50 font-mono text-[10px] uppercase block mb-2">Stack Components</span>
                          <div className="flex flex-wrap gap-1.5">
                            {p.tech.map((t) => (
                              <span
                                key={t}
                                className="px-2 py-0.5 rounded-md font-mono text-[11px] bg-[#D4A574]/10 text-[#EDE7D9] border border-[#D4A574]/20"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {currentTab === 'telemetry' && (
                        <div className="space-y-1.5 p-2.5 bg-[#0C0B0A]/80 border border-[#D4A574]/15 rounded-xl font-mono text-xs">
                          {Object.entries(p.stats).map(([k, v]) => (
                            <div key={k} className="flex justify-between items-center">
                              <span className="text-[#EDE7D9]/60 text-[11px]">{k}:</span>
                              <span className="text-[#D4A574] font-semibold text-[11px]">{v}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="pt-4 border-t border-[#D4A574]/15 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1 text-[11px] font-mono text-[#EDE7D9]/50 line-clamp-1">
                      {p.tech.slice(0, 2).join(' · ')}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-mono text-xs font-bold bg-[#D4A574] text-[#0C0C0C] hover:bg-[#E8C88A] transition-colors shadow-[0_2px_10px_rgba(212,165,116,0.3)]"
                        >
                          <span>Demo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}

                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-mono text-xs font-medium bg-[#241F1A] text-[#D4A574] border border-[#D4A574]/30 hover:border-[#D4A574] hover:bg-[#2F2922] transition-all"
                      >
                        <span>Code</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
