import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import ProjectsSection, { PROJECTS_DATA } from './ProjectsSection'

vi.mock('framer-motion')

describe('ProjectsSection (Cybernetic Command Center)', () => {
  afterEach(() => {
    cleanup()
    vi.clearAllMocks()
  })

  it('renders the section heading', () => {
    render(<ProjectsSection />)
    expect(screen.getByRole('heading', { level: 2, name: /FEATURED PROJECTS/i })).toBeInTheDocument()
  })

  it('renders the eyebrow badge', () => {
    render(<ProjectsSection />)
    expect(screen.getByText(/Interactive Telemetry Deck/i)).toBeInTheDocument()
  })

  it('renders all category filter buttons', () => {
    render(<ProjectsSection />)
    expect(screen.getByRole('button', { name: /All Systems \(9\)/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /AI & Agents \(2\)/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Full-Stack \(2\)/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /RAG & Search \(1\)/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Systems & RL \(1\)/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Data & Tools \(2\)/i })).toBeInTheDocument()
  })

  it('renders all 8 project cards plus the 9th GitHub CTA card', () => {
    render(<ProjectsSection />)
    expect(PROJECTS_DATA).toHaveLength(9)

    // Check first 8 projects
    expect(screen.getByText('videoreverse')).toBeInTheDocument()
    expect(screen.getByText('AI-News-Bot')).toBeInTheDocument()
    expect(screen.getByText('WhatIF')).toBeInTheDocument()
    expect(screen.getByText('Capstone-Forage')).toBeInTheDocument()
    expect(screen.getByText('Resilience-Ops-Env')).toBeInTheDocument()
    expect(screen.getByText('web-crawl')).toBeInTheDocument()
    expect(screen.getByText('data-analysis')).toBeInTheDocument()
    expect(screen.getByText('IdeaForge_2k26')).toBeInTheDocument()

    // Check 9th card (GitHub CTA)
    expect(screen.getByText('Explore More on GitHub')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Visit GitHub Profile/i })).toHaveAttribute(
      'href',
      'https://github.com/Venkata-Manoj'
    )
  })

  it('switches in-card sub-tabs to Pipeline Architecture, Tech Specs, and Telemetry', () => {
    render(<ProjectsSection />)

    // Initially Overview tab is active for videoreverse
    expect(
      screen.getByText(/Deconstruct any video into production-ready prompts for video AI models/i)
    ).toBeInTheDocument()

    // Click Pipeline tab on first card
    const pipelineBtns = screen.getAllByRole('button', { name: /Pipeline/i })
    fireEvent.click(pipelineBtns[0])

    expect(screen.getByText(/Frame Decomposition → Optical Flow Extraction/i)).toBeInTheDocument()

    // Click Tech Specs tab on first card
    const specsBtns = screen.getAllByRole('button', { name: /Tech Specs/i })
    fireEvent.click(specsBtns[0])

    expect(screen.getByText('FFmpeg')).toBeInTheDocument()

    // Click Telemetry tab on first card
    const telemetryBtns = screen.getAllByRole('button', { name: /Telemetry/i })
    fireEvent.click(telemetryBtns[0])

    expect(screen.getByText('28 tests')).toBeInTheDocument()
  })

  it('filters project cards when clicking category filter chips', () => {
    render(<ProjectsSection />)

    // Filter to Full-Stack
    const fullStackBtn = screen.getByRole('button', { name: /Full-Stack \(2\)/i })
    fireEvent.click(fullStackBtn)

    // Full-stack projects should be present
    expect(screen.getByText('WhatIF')).toBeInTheDocument()
    expect(screen.getByText('IdeaForge_2k26')).toBeInTheDocument()

    // Non-full-stack project should be filtered out
    expect(screen.queryByText('videoreverse')).not.toBeInTheDocument()

    // GitHub CTA card should always remain visible
    expect(screen.getByText('Explore More on GitHub')).toBeInTheDocument()
  })

  it('renders live demo buttons for projects with live URLs', () => {
    render(<ProjectsSection />)

    // WhatIF has a live URL
    const demoLinks = screen.getAllByRole('link', { name: /Demo/i })
    expect(demoLinks.length).toBeGreaterThan(0)
    expect(demoLinks[0]).toHaveAttribute('href', 'https://what-if-henna.vercel.app')
  })
})
