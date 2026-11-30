import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import ProjectsSection from './ProjectsSection'
import { PROJECTS_DATA, FILTER_CATEGORIES, filterProjects } from '../lib/projects'

vi.mock('framer-motion')

describe('ProjectsSection', () => {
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

  it('renders derived category filter buttons', () => {
    render(<ProjectsSection />)
    expect(screen.getByRole('button', { name: /All Systems \(10\)/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /AI & Agents \(4\)/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Full-Stack \(3\)/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Data & Tools \(3\)/i })).toBeInTheDocument()
  })

  it('puts SnapX first, then previously present projects, then latest repos, then GitHub CTA', () => {
    render(<ProjectsSection />)
    expect(PROJECTS_DATA).toHaveLength(11)

    // SnapX first
    expect(PROJECTS_DATA[0].name).toBe('SnapX')
    expect(screen.getByText('SnapX')).toBeInTheDocument()

    // previously present projects follow SnapX
    const names = PROJECTS_DATA.map((p) => p.name)
    expect(names.indexOf('SnapX')).toBeLessThan(names.indexOf('videoreverse'))
    expect(names.indexOf('SnapX')).toBeLessThan(names.indexOf('AI-News-Bot'))
    expect(names.indexOf('SnapX')).toBeLessThan(names.indexOf('WhatIF'))
    expect(names.indexOf('SnapX')).toBeLessThan(names.indexOf('web-crawl'))
    expect(names.indexOf('SnapX')).toBeLessThan(names.indexOf('data-analysis'))
    expect(names.indexOf('SnapX')).toBeLessThan(names.indexOf('IdeaForge_2k26'))

    // latest repos added
    expect(screen.getByText('tinyverify')).toBeInTheDocument()
    expect(screen.getByText('mrscan')).toBeInTheDocument()
    expect(screen.getByText('transcribo')).toBeInTheDocument()

    // GitHub CTA last
    expect(screen.getByText('Explore More on GitHub')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Visit GitHub Profile/i })).toHaveAttribute(
      'href',
      'https://github.com/Venkata-Manoj'
    )
  })

  it('mentions SnapX 100+ users in first week', () => {
    render(<ProjectsSection />)
    const telemetryBtns = screen.getAllByRole('button', { name: /Telemetry/i })
    fireEvent.click(telemetryBtns[0]) // first card = SnapX
    expect(screen.getByText('100+ in first week')).toBeInTheDocument()
  })

  it('filters project cards when clicking category filter chips', () => {
    render(<ProjectsSection />)
    const fullStackBtn = screen.getByRole('button', { name: /Full-Stack \(3\)/i })
    fireEvent.click(fullStackBtn)

    expect(screen.getByText('SnapX')).toBeInTheDocument()
    expect(screen.getByText('WhatIF')).toBeInTheDocument()
    expect(screen.getByText('IdeaForge_2k26')).toBeInTheDocument()
    expect(screen.queryByText('videoreverse')).not.toBeInTheDocument()
    // GitHub CTA card should always remain visible
    expect(screen.getByText('Explore More on GitHub')).toBeInTheDocument()
  })

  it('renders live demo buttons for projects with live URLs', () => {
    render(<ProjectsSection />)
    const demoLinks = screen.getAllByRole('link', { name: /Demo/i })
    expect(demoLinks.length).toBeGreaterThan(0)
    // SnapX first -> Chrome Web Store live link
    expect(demoLinks[0]).toHaveAttribute('href', 'https://chromewebstore.google.com/detail/snapx/emoeecfkmmgpleilbpmnnmommhfakacb')
  })
})

describe('projects data contracts', () => {
  it('derives filter counts from data (no hardcoded counts)', () => {
    const real = PROJECTS_DATA.filter((p) => !p.cta)
    expect(FILTER_CATEGORIES[0].label).toBe(`All Systems (${real.length})`)
    expect(filterProjects('all')).toHaveLength(real.length)
    expect(filterProjects('full-stack').every((p) => p.category === 'full-stack')).toBe(true)
  })
})
