import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Sparkles, X, ExternalLink } from 'lucide-react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

/* =====================================================================
   DATA — 12 Verified Credentials (Gold/Bronze theme alignment)
   Images live in /public/certificates/ — Vite serves them at root.
   ===================================================================== */

export interface CertificateItem {
  id: string
  title: string
  org: string
  date: string
  image: string
  accent: string
  domain: 'ai' | 'data' | 'python' | 'cohort' | 'web'
  domainLabel: string
  badge: { letter: string; color: string; label: string }
  elementSymbol: string
  atomicNumber: number
  skills: string[]
  credentialUrl: string
  description: string
}

export const CERTS_DATA: CertificateItem[] = [
  {
    id: 'ai-fundamentals',
    title: 'AI Fundamentals',
    org: 'DataCamp',
    date: '2026',
    image: '/certificates/AI_Fundamentals_DC.webp',
    accent: '#D4A574',
    domain: 'ai',
    domainLabel: 'Artificial Intelligence',
    badge: { letter: '🏕️', color: '#03C04A', label: 'DataCamp' },
    elementSymbol: 'Ai',
    atomicNumber: 1,
    skills: ['Machine Learning Basics', 'Supervised Learning', 'Model Evaluation', 'AI Ethics'],
    credentialUrl: 'https://datacamp.com',
    description: 'Comprehensive mastery of core AI concepts, algorithmic workflows, bias mitigation, and modern neural network foundations.',
  },
  {
    id: 'api-fundamentals',
    title: 'API Fundamentals',
    org: 'DataCamp',
    date: '2026',
    image: '/certificates/API_DC.webp',
    accent: '#D4A574',
    domain: 'web',
    domainLabel: 'Web & Systems',
    badge: { letter: '🏕️', color: '#03C04A', label: 'DataCamp' },
    elementSymbol: 'Api',
    atomicNumber: 2,
    skills: ['REST Architecture', 'JSON / Payloads', 'HTTP Headers & Status Codes', 'API Authentication'],
    credentialUrl: 'https://datacamp.com',
    description: 'Practical training on consuming, designing, and testing robust RESTful web interfaces and token-authenticated endpoints.',
  },
  {
    id: 'ai-engineer-data-science',
    title: 'AI Engineer — Data Science',
    org: 'DataCamp',
    date: '2026',
    image: '/certificates/AiE_DS_DC.webp',
    accent: '#C4956A',
    domain: 'data',
    domainLabel: 'Data Science & ML',
    badge: { letter: '🏕️', color: '#03C04A', label: 'DataCamp' },
    elementSymbol: 'Ds',
    atomicNumber: 3,
    skills: ['Exploratory Data Analysis', 'Scikit-Learn', 'Feature Engineering', 'Predictive Modeling'],
    credentialUrl: 'https://datacamp.com',
    description: 'Advanced track covering data pipelines, statistical model validation, loss optimization, and enterprise data transformations.',
  },
  {
    id: 'ai-engineer-development',
    title: 'AI Engineer — Development',
    org: 'DataCamp',
    date: '2026',
    image: '/certificates/AiE_dev_DC.webp',
    accent: '#A67C52',
    domain: 'ai',
    domainLabel: 'AI Application Dev',
    badge: { letter: '🏕️', color: '#03C04A', label: 'DataCamp' },
    elementSymbol: 'Dev',
    atomicNumber: 4,
    skills: ['Model Serving & Deployment', 'Prompt Engineering', 'LangChain Workflows', 'Vector Databases'],
    credentialUrl: 'https://datacamp.com',
    description: 'Production-ready AI engineering techniques: building robust agent workflows, LLM orchestration, and low-latency API integration.',
  },
  {
    id: 'python-programming',
    title: 'Python Programming',
    org: 'Kaggle',
    date: '2025',
    image: '/certificates/B V Manoj - Python.webp',
    accent: '#B8895E',
    domain: 'python',
    domainLabel: 'Python Core',
    badge: { letter: '🏆', color: '#20BEFF', label: 'Kaggle' },
    elementSymbol: 'Py',
    atomicNumber: 5,
    skills: ['Data Structures', 'List Comprehensions', 'Algorithmic Optimization', 'Object-Oriented Python'],
    credentialUrl: 'https://kaggle.com',
    description: 'Verified Kaggle certificate proving high efficiency in idiomatic Python, memory management, and computational logic.',
  },
  {
    id: 'gdg-s13-cohort',
    title: 'Season 13 Cohort',
    org: 'Google Developer Groups',
    date: '2026',
    image: '/certificates/B V Manoj_certificate_s13.webp',
    accent: '#C4956A',
    domain: 'cohort',
    domainLabel: 'Community & Leadership',
    badge: { letter: '🌐', color: '#4285F4', label: 'GDG' },
    elementSymbol: 'Gdg',
    atomicNumber: 6,
    skills: ['Cloud Native Architecture', 'Team Collaboration', 'Google Technologies', 'Open Source'],
    credentialUrl: 'https://gdg.community.dev',
    description: 'Graduation from Google Developer Groups Season 13 technical cohort covering cloud technologies and scalable architectures.',
  },
  {
    id: 'ai-power-weekend',
    title: 'Ultimate AI Power Weekend',
    org: 'Outskill',
    date: '2025',
    image: '/certificates/Certificate - B V Manoj - The Ultimate AI Power Weekend_pages-to-jpg-0001.webp',
    accent: '#D4A574',
    domain: 'ai',
    domainLabel: 'Generative AI Sprint',
    badge: { letter: '🚀', color: '#7C3AED', label: 'Outskill' },
    elementSymbol: 'Out',
    atomicNumber: 7,
    skills: ['Rapid Prototyping', 'Generative Media', 'Autonomous Agents', 'Product Sense'],
    credentialUrl: 'https://outskill.com',
    description: 'Intensive engineering hackathon sprint designing, executing, and deploying end-to-end generative AI MVPs under strict timelines.',
  },
  {
    id: 'embeddings-fundamentals',
    title: 'Embeddings Fundamentals',
    org: 'DataCamp',
    date: '2026',
    image: '/certificates/Embeddings_DC.webp',
    accent: '#A67C52',
    domain: 'ai',
    domainLabel: 'Vector Mathematics',
    badge: { letter: '🏕️', color: '#03C04A', label: 'DataCamp' },
    elementSymbol: 'Emb',
    atomicNumber: 8,
    skills: ['Vector Mathematics', 'Cosine Similarity', 'Text Embeddings', 'High-Dimensional Indexing'],
    credentialUrl: 'https://datacamp.com',
    description: 'In-depth mathematical study of word and document embeddings, dimensionality reduction (t-SNE/PCA), and dense retrieval.',
  },
  {
    id: 'large-language-models',
    title: 'Large Language Models',
    org: 'DataCamp',
    date: '2026',
    image: '/certificates/LLM_DC.webp',
    accent: '#D4A574',
    domain: 'ai',
    domainLabel: 'Deep Learning & Transformers',
    badge: { letter: '🏕️', color: '#03C04A', label: 'DataCamp' },
    elementSymbol: 'Llm',
    atomicNumber: 9,
    skills: ['Transformer Architecture', 'Attention Mechanisms', 'Fine-Tuning Strategies', 'Context Windows'],
    credentialUrl: 'https://datacamp.com',
    description: 'Theoretical and hands-on mastery of Transformer architectures, self-attention, tokenization, RLHF, and inference scaling.',
  },
  {
    id: 'nielit-ai-cert',
    title: 'AI Certification',
    org: 'NIELIT',
    date: '2026',
    image: '/certificates/NIELIT.webp',
    accent: '#C4956A',
    domain: 'cohort',
    domainLabel: 'Government Accreditation',
    badge: { letter: '🎓', color: '#1E3A5F', label: 'NIELIT' },
    elementSymbol: 'Gov',
    atomicNumber: 10,
    skills: ['Govt AI Standards', 'Computer Systems', 'Applied ML', 'Data Governance'],
    credentialUrl: 'https://nielit.gov.in',
    description: 'National Institute of Electronics & Information Technology accredited certification in Applied Artificial Intelligence.',
  },
  {
    id: 'rag-bootcamp',
    title: 'RAG Bootcamp',
    org: 'KodeKloud',
    date: '2026',
    image: '/certificates/RAG-BootCamp-KodeKloud.webp',
    accent: '#B8895E',
    domain: 'ai',
    domainLabel: 'Retrieval Augmented Generation',
    badge: { letter: '☁️', color: '#DC2626', label: 'KodeKloud' },
    elementSymbol: 'Rag',
    atomicNumber: 11,
    skills: ['Chunking Strategies', 'Hybrid Search', 'Reranking Models', 'Context Compression'],
    credentialUrl: 'https://kodekloud.com',
    description: 'Production RAG pipeline engineering: semantic chunking, BM25 + vector hybrid retrieval, rerankers, and hallucination guardrails.',
  },
  {
    id: 'jio-course-certificate',
    title: 'Jio Course Certificate',
    org: 'Jio',
    date: '2026',
    image: '/certificates/course_certificate_jio.webp',
    accent: '#A67C52',
    domain: 'cohort',
    domainLabel: 'Telecommunications & Systems',
    badge: { letter: '📡', color: '#D81B60', label: 'Jio' },
    elementSymbol: 'Jio',
    atomicNumber: 12,
    skills: ['Network Architecture', 'Digital Infrastructure', 'Enterprise Platforms', 'Telecom Systems'],
    credentialUrl: 'https://jio.com',
    description: 'Industry-standard technical certification in modern digital telecommunication infrastructure and cloud network systems.',
  },
]

const DOMAIN_FILTERS = [
  { id: 'all', label: 'All Credentials (12)' },
  { id: 'ai', label: 'AI & LLMs' },
  { id: 'data', label: 'Data Science' },
  { id: 'python', label: 'Python Core' },
  { id: 'cohort', label: 'Cohorts & Govt' },
]

/* =====================================================================
   VAULT CARD COMPONENT — 3D Tilt + Prismatic Foil Sweep
   ===================================================================== */

interface VaultCardProps {
  cert: CertificateItem
  onSelect: (cert: CertificateItem) => void
  prefersReducedMotion: boolean
}

function VaultCard({ cert, onSelect, prefersReducedMotion }: VaultCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !cardRef.current) return
      const rect = cardRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2

      // Subtle ±8deg max tilt
      const rX = ((y - centerY) / centerY) * -8
      const rY = ((x - centerX) / centerX) * 8

      setRotateX(rX)
      setRotateY(rY)
    },
    [prefersReducedMotion]
  )

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false)
    setRotateX(0)
    setRotateY(0)
  }, [])

  return (
    <motion.div
      layout
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      style={{
        perspective: 1000,
      }}
      className="h-full"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(cert)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelect(cert)
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        aria-haspopup="dialog"
        aria-label={`View ${cert.title} certificate details`}
        style={{
          transform: !prefersReducedMotion
            ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) ${isHovered ? 'translateY(-6px)' : 'translateY(0px)'}`
            : undefined,
          transition: isHovered
            ? 'transform 0.15s ease-out, border-color 0.3s, box-shadow 0.4s'
            : 'transform 0.5s ease-out, border-color 0.3s, box-shadow 0.4s',
          background: 'linear-gradient(150deg, rgba(26, 24, 22, 0.85), rgba(12, 11, 10, 0.95))',
          boxShadow: isHovered
            ? '0 25px 50px -12px rgba(212, 165, 116, 0.25), 0 0 0 1px rgba(212, 165, 116, 0.35)'
            : '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
        }}
        className="group relative flex flex-col justify-between h-full p-5 sm:p-6 rounded-[var(--r-lg)] border border-[rgba(212,165,116,0.18)] cursor-pointer overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-all"
      >
        {/* Prismatic Foil Shimmer Effect on Hover */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            isHovered ? 'opacity-100 animate-foil-sweep' : 'opacity-0'
          }`}
          style={{
            background:
              'linear-gradient(125deg, rgba(255,255,255,0) 30%, rgba(212,165,116,0.15) 45%, rgba(232,200,138,0.3) 50%, rgba(166,124,82,0.15) 55%, rgba(255,255,255,0) 70%)',
            backgroundSize: '200% 200%',
          }}
        />

        {/* Ambient Top Glow */}
        <div
          className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-44 h-44 rounded-full blur-[40px] opacity-25 group-hover:opacity-60 transition-opacity duration-500"
          style={{ background: cert.accent }}
        />

        <div>
          {/* Certificate Thumbnail Preview */}
          <div className="relative w-full h-40 mb-4 rounded-[var(--r-md)] overflow-hidden border border-[rgba(212,165,116,0.15)] bg-black/80 flex items-center justify-center">
            <img
              src={encodeURI(cert.image)}
              alt={cert.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            {/* Overlay badge on top right */}
            <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md text-[0.65rem] font-['JetBrains_Mono',monospace] tracking-wider uppercase bg-black/75 border border-[rgba(212,165,116,0.3)] text-[#EDE7D9] backdrop-blur-sm">
              {cert.elementSymbol} · #{cert.atomicNumber}
            </div>
          </div>

          {/* Org & Date meta line */}
          <div className="flex items-center justify-between text-xs font-['JetBrains_Mono',monospace] text-[#D4A574] mb-1.5">
            <div className="flex items-center gap-1.5 font-medium">
              <span>{cert.badge.letter}</span>
              <span>{cert.org}</span>
            </div>
            <span className="text-[rgba(237,231,217,0.5)]">{cert.date}</span>
          </div>

          {/* Title */}
          <h3 className="font-['Kanit',sans-serif] text-lg sm:text-xl font-bold text-white tracking-wide leading-snug mb-3 group-hover:text-[#EDE7D9] transition-colors">
            {cert.title}
          </h3>
        </div>

        {/* Skills Tag Pills (Top 3) */}
        <div className="mt-4 pt-3 border-t border-[rgba(212,165,116,0.1)] flex flex-wrap gap-1.5 items-center">
          {cert.skills.slice(0, 3).map((skill, idx) => (
            <span
              key={idx}
              className="inline-flex items-center text-[0.68rem] px-2 py-0.5 rounded-full border border-[rgba(212,165,116,0.15)] bg-[rgba(212,165,116,0.06)] text-[rgba(237,231,217,0.85)] font-light"
            >
              {skill}
            </span>
          ))}
          {cert.skills.length > 3 && (
            <span className="text-[0.65rem] font-['JetBrains_Mono',monospace] text-[rgba(212,165,116,0.7)]">
              +{cert.skills.length - 3}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

/* =====================================================================
   MAIN COMPONENT — Holographic Vault Gallery & Detail Lightbox
   ===================================================================== */

export default function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null)
  const [activeDomain, setActiveDomain] = useState<string>('all')
  const prefersReducedMotion = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const headerInView = useInView(sectionRef, { once: true, margin: '-60px' })

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedCert) {
        setSelectedCert(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedCert])

  // Filter items
  const filteredCerts =
    activeDomain === 'all'
      ? CERTS_DATA
      : CERTS_DATA.filter((c) => c.domain === activeDomain)

  return (
    <section
      id="certificates"
      ref={sectionRef}
      role="region"
      aria-label="Certificates"
      className="relative py-28 max-md:py-20 overflow-hidden bg-gradient-to-b from-[#0a0a0f] via-[#0d0c0b] to-[#0a0a0f]"
    >
      {/* ── Background Elements ── */}
      <div className="absolute inset-0 pointer-events-none gold-grid-overlay opacity-30" />
      <div
        className="absolute -top-32 -left-32 w-[650px] h-[650px] rounded-full pointer-events-none blur-[90px] opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(212,165,116,0.25), transparent 70%)' }}
      />
      <div
        className="absolute -bottom-32 -right-32 w-[650px] h-[650px] rounded-full pointer-events-none blur-[90px] opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(166,124,82,0.25), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section Header ── */}
        <div className="text-center max-w-3xl mx-auto mb-14 max-sm:mb-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(212,165,116,0.25)] bg-[rgba(212,165,116,0.06)] text-[#D4A574] text-xs font-['JetBrains_Mono',monospace] tracking-wider uppercase mb-4"
          >
            <Sparkles size={13} className="text-[#D4A574]" />
            <span>Verified Credentials</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-['Kanit',sans-serif] text-4xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#EDE7D9] via-[#D4A574] to-[#A67C52] tracking-tight uppercase"
          >
            CERTIFICATES
          </motion.h2>

          {/* Gold Underline Ornament */}
          <div className="flex items-center justify-center gap-2 my-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A574]" />
            <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-[#D4A574] to-transparent" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A574]" />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base font-light text-[rgba(237,231,217,0.7)] leading-relaxed"
          >
            Explore verified professional certifications in Generative AI, LLM Architecture, Data Science, and Systems Engineering.
          </motion.p>
        </div>

        {/* ── Category Domain Filter Chips ── */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {DOMAIN_FILTERS.map((filter) => {
            const isActive = activeDomain === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveDomain(filter.id)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-['JetBrains_Mono',monospace] cursor-pointer transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#D4A574] ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D4A574] to-[#A67C52] text-[#0C0C0C] font-semibold shadow-[0_4px_20px_rgba(212,165,116,0.35)]'
                    : 'bg-[rgba(26,24,22,0.7)] text-[rgba(237,231,217,0.75)] border border-[rgba(212,165,116,0.18)] hover:border-[#D4A574] hover:text-white'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        {/* ── Holographic Vault Grid ── */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredCerts.map((cert) => (
              <VaultCard
                key={cert.id}
                cert={cert}
                onSelect={(c) => setSelectedCert(c)}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── Lightbox Detail Modal / Drawer ── */}
      <AnimatePresence>
        {selectedCert && (
          <>
            {/* Scrim Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedCert(null)}
              className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm cursor-pointer"
              aria-hidden="true"
            />

            {/* Modal Dialog */}
            <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 overflow-y-auto pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedCert.title} certificate details`}
                data-testid="cert-panel"
                className="pointer-events-auto relative w-full max-w-xl p-6 sm:p-8 rounded-[var(--r-lg)] bg-gradient-to-b from-[#1c1916] to-[#0f0e0d] border border-[rgba(212,165,116,0.3)] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto"
              >
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center bg-[rgba(212,165,116,0.1)] border border-[rgba(212,165,116,0.25)] text-[#D4A574] hover:bg-[rgba(212,165,116,0.25)] hover:rotate-90 transition-all duration-300 cursor-pointer"
                >
                  <X size={18} />
                </button>

                {/* Header Meta */}
                <div className="text-center mb-6 pr-8">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-['JetBrains_Mono',monospace] text-[#D4A574] bg-[rgba(212,165,116,0.1)] border border-[rgba(212,165,116,0.25)] mb-2">
                    <span>{selectedCert.badge.letter}</span>
                    <span>{selectedCert.org}</span>
                    <span>·</span>
                    <span>{selectedCert.date}</span>
                  </div>
                  <h3 className="font-['Kanit',sans-serif] text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {selectedCert.title}
                  </h3>
                  <div className="text-xs font-['JetBrains_Mono',monospace] text-[rgba(212,165,116,0.7)] mt-1">
                    {selectedCert.domainLabel}
                  </div>
                </div>

                {/* Certificate Image Preview */}
                <div className="relative w-full rounded-[var(--r-md)] overflow-hidden border border-[rgba(212,165,116,0.2)] bg-black mb-5">
                  <img
                    src={encodeURI(selectedCert.image)}
                    alt={selectedCert.title}
                    className="w-full h-auto max-h-[340px] object-contain mx-auto display-block"
                    onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                </div>

                {/* Description */}
                <p className="text-sm font-light text-[rgba(237,231,217,0.85)] leading-relaxed mb-5">
                  {selectedCert.description}
                </p>

                {/* Validated Competencies */}
                <div className="mb-6">
                  <div className="text-xs font-['JetBrains_Mono',monospace] uppercase text-[#D4A574] tracking-wider mb-2.5">
                    Validated Competencies
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedCert.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border border-[rgba(212,165,116,0.2)] bg-[rgba(212,165,116,0.08)] text-[#EDE7D9]"
                      >
                        <CheckCircle2 size={12} className="text-[#D4A574]" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-[rgba(212,165,116,0.15)]">
                  <a
                    href={encodeURI(selectedCert.image)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-['JetBrains_Mono',monospace] text-[rgba(237,231,217,0.8)] border border-[rgba(212,165,116,0.2)] hover:border-[#D4A574] hover:text-white transition-colors"
                  >
                    <span>Full Size</span>
                    <ExternalLink size={13} />
                  </a>
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-['JetBrains_Mono',monospace] font-semibold bg-gradient-to-r from-[#D4A574] to-[#A67C52] text-[#0C0C0C] hover:opacity-95 shadow-[0_4px_16px_rgba(212,165,116,0.25)] transition-all"
                  >
                    <span>Verify Credential</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}
