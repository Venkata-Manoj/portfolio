import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send } from 'lucide-react'

interface Message {
  role: 'user' | 'bot'
  text: string
}

interface QA {
  keywords: string[]
  answer: string
}

const KNOWLEDGE_BASE: QA[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'yo'],
    answer: "Hey! I'm Manoj's assistant. Ask me anything about him — his skills, projects, education, or how to reach him.",
  },
  {
    keywords: ['name', 'who'],
    answer: "His name is Ballani Venkata Manoj — goes by Manoj. He's an AI Engineer, Data Scientist, and Full-Stack Developer.",
  },
  {
    keywords: ['education', 'study', 'college', 'university', 'degree', 'school'],
    answer: "Manoj is pursuing B.Tech in CSE (AI & Data Science) at SIMATS Engineering / Saveetha University, graduating 2028 with a 9.2 CGPA. He completed Class XII at SR Junior College with 95.6%.",
  },
  {
    keywords: ['skill', 'tech', 'stack', 'language', 'framework', 'know'],
    answer: "Manoj works across 33+ technologies including Python, TypeScript, React, Next.js, Node.js, Firebase, MongoDB, Scikit-Learn, XGBoost, OpenCV, FFmpeg, Docker, and CI/CD pipelines.",
  },
  {
    keywords: ['project', 'built', 'built', 'portfolio', 'work'],
    answer: "He's built 10 featured projects: SnapX (Chrome extension to vanish from video calls; 100+ users in first week), videoreverse (AI video prompting), AI-News-Bot (6-LLM fallback news agent), WhatIF (UI component safety analyzer), web-crawl (BFS website cloner), data-analysis (6 ML systems), IdeaForge_2k26 (e-certificate platform), tinyverify (official-registry verification), mrscan (network security scanner), and transcribo (local-first AI audio). Plus 37+ repos on GitHub.",
  },
  {
    keywords: ['certificate', 'certification', 'course'],
    answer: "Manoj holds verified certificates in AI Fundamentals, LLM & RAG Pipelines, Embeddings & APIs, Prompt Engineering, and Python Programming from providers like NVIDIA, KodeKloud, and Jio Institute.",
  },
  {
    keywords: ['contact', 'reach', 'email', 'connect', 'social', 'link'],
    answer: "You can reach Manoj via the contact form on this site, or connect through GitHub (@Venkata-Manoj), LinkedIn, X, or Instagram. Links are in the Contact section below.",
  },
  {
    keywords: ['github', 'repo', 'code', 'open source'],
    answer: "Check out his GitHub at github.com/Venkata-Manoj — 37+ public repositories spanning AI/ML experiments, full-stack apps, CLI utilities, and cloud automation.",
  },
  {
    keywords: ['experience', 'work history', 'job', 'internship'],
    answer: "Manoj is currently a student (B.Tech 2024–2028) building production-grade systems. His hands-on experience comes from deploying 6+ full-stack and ML projects with real users.",
  },
  {
    keywords: ['about', 'tell me', 'summary', 'overview', 'intro'],
    answer: "Manoj is a B.Tech AI & Data Science student who builds production-grade systems across machine learning, generative AI, and full-stack development. He has 37+ open-source repos, 10 featured projects, and multiple industry certifications.",
  },
]

const SUGGESTIONS = [
  'Tell me about Manoj',
  'What are his skills?',
  'Show his projects',
  'How to contact him?',
]

export default function PamWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: "Hi! I'm Manoj's assistant. Ask me anything about him." },
  ])
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const getResponse = (question: string): string => {
    const q = question.toLowerCase()
    for (const item of KNOWLEDGE_BASE) {
      if (item.keywords.some((k) => q.includes(k))) {
        return item.answer
      }
    }
    return "I'm not sure about that. Try asking about Manoj's skills, projects, education, certificates, or how to contact him."
  }

  const handleSend = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const reply = getResponse(trimmed)
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'bot', text: reply },
    ])
    setInput('')
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="chat-bubble"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            style={{ animation: 'pam-gold-pulse 2.5s ease-in-out infinite' }}
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#D4A574] to-[#A67C52] text-[#0C0C0C] shadow-2xl cursor-pointer hover:scale-105 active:scale-95 transition-transform"
          >
            <img src="/chatbot-logo.svg" alt="" className="w-7 h-7" />
          </motion.button>
        ) : (
          <motion.div
            key="chat-panel"
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] sm:w-96 max-h-[70vh] rounded-2xl border border-[#D4A574]/20 bg-[#141418]/95 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#D4A574]/15">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center">
                  <img src="/chatbot-logo.svg" alt="" className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Manoj's Assistant</div>
                  <div className="text-[10px] uppercase tracking-widest text-[#D4A574]">Ask me anything</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-[200px]">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-[#D4A574] to-[#A67C52] text-[#0C0C0C] font-medium rounded-br-md'
                        : 'bg-white/8 border border-white/10 text-white/85 rounded-bl-md'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleSend(s)}
                    className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#D4A574]/10 text-[#D4A574] border border-[#D4A574]/25 hover:bg-[#D4A574]/20 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend(input)
              }}
              className="px-4 py-3 border-t border-[#D4A574]/15 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Manoj..."
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4A574]/50 transition-colors"
              />
              <button
                type="submit"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4A574] to-[#A67C52] text-[#0C0C0C] hover:brightness-110 active:scale-95 transition-all"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
