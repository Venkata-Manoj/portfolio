import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from './Navbar'

vi.mock('framer-motion')

describe('Navbar', () => {
  afterEach(() => {
    cleanup()
    vi.clearAllMocks()
  })

  it('renders all navigation items', () => {
    render(<Navbar />)
    const navItems = ['Home', 'About', 'Education', 'Projects', 'Certificates', 'Contact']
    navItems.forEach((label) => {
      const links = screen.getAllByText(label)
      expect(links.length).toBeGreaterThanOrEqual(1)
    })
  })

  it('renders logo and brand name', () => {
    render(<Navbar />)
    expect(screen.getByText('Manoj')).toBeInTheDocument()
    const logo = screen.getByAltText('B V Manoj')
    expect(logo).toBeInTheDocument()
  })

  it('renders resume preview link in desktop actions', () => {
    render(<Navbar />)
    const resumeLinks = screen.getAllByText('Resume')
    expect(resumeLinks.length).toBe(2)
    resumeLinks.forEach((link) => {
      const anchor = link.closest('a')
      expect(anchor).toHaveAttribute('href', 'https://venkata-manoj.vercel.app/Resume_Manoj.pdf')
    })
  })

  it('does not render tour button', () => {
    render(<Navbar />)
    expect(screen.queryByText('Tour')).not.toBeInTheDocument()
  })

  it('toggles mobile menu when hamburger button is clicked', async () => {
    render(<Navbar />)
    const user = userEvent.setup()

    const menuButton = screen.getByLabelText('Toggle menu')
    expect(menuButton).toBeInTheDocument()
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')

    // Open
    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')

    // Close
    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes mobile menu when a nav item is clicked', async () => {
    render(<Navbar />)
    const user = userEvent.setup()

    const menuButton = screen.getByLabelText('Toggle menu')
    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')

    // Click a nav link inside the mobile menu
    const aboutLinks = screen.getAllByText('About')
    // Click the first one (both desktop and mobile render, but both should close)
    await user.click(aboutLinks[0])
    // After clicking a link, menu should close
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })
})
