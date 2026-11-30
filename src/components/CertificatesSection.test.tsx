import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import CertificatesSection from './CertificatesSection'

vi.mock('framer-motion')

describe('CertificatesSection', () => {
  afterEach(() => {
    cleanup()
    vi.clearAllMocks()
  })

  it('renders the section heading', () => {
    render(<CertificatesSection />)
    expect(screen.getByText('CERTIFICATES')).toBeInTheDocument()
  })

  it('renders the "Verified Credentials" eyebrow', () => {
    render(<CertificatesSection />)
    expect(screen.getByText('Verified Credentials')).toBeInTheDocument()
  })

  it('renders domain filter buttons', () => {
    render(<CertificatesSection />)
    expect(screen.getByText(/All Credentials/i)).toBeInTheDocument()
    expect(screen.getByText('AI & LLMs')).toBeInTheDocument()
    expect(screen.getByText('Data Science')).toBeInTheDocument()
    expect(screen.getByText('Python Core')).toBeInTheDocument()
    expect(screen.getByText('Cohorts & Govt')).toBeInTheDocument()
  })

  it('renders certificate cards with titles and organization info', () => {
    render(<CertificatesSection />)
    expect(screen.getByText('AI Fundamentals')).toBeInTheDocument()
    expect(screen.getByText('Python Programming')).toBeInTheDocument()
    expect(screen.getByText('API Fundamentals')).toBeInTheDocument()
  })

  it('filters certificates when clicking category buttons', () => {
    render(<CertificatesSection />)
    const pythonFilter = screen.getByText('Python Core')
    fireEvent.click(pythonFilter)

    expect(screen.getByText('Python Programming')).toBeInTheDocument()
    expect(screen.queryByText('API Fundamentals')).not.toBeInTheDocument()
  })

  it('opens and closes the detail modal on card selection and close click', () => {
    render(<CertificatesSection />)
    const card = screen.getByLabelText('View AI Fundamentals certificate details')
    fireEvent.click(card)

    expect(screen.getByTestId('cert-panel')).toBeInTheDocument()
    expect(screen.getByText('Validated Competencies')).toBeInTheDocument()
    expect(screen.getByText('Verify Credential')).toBeInTheDocument()

    const closeBtn = screen.getByLabelText('Close modal')
    fireEvent.click(closeBtn)
    expect(screen.queryByTestId('cert-panel')).not.toBeInTheDocument()
  })
})
