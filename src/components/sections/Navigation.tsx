'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import CalendlyButton from '@/components/ui/CalendlyButton'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Process',  href: '#process' },
  { label: 'Results',  href: '#results' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [scrollY, setScrollY]   = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrollY(y)
      setScrolled(y > 60)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        className="fixed left-0 right-0 z-50"
        style={{
          top: Math.max(0, 40 - scrollY),
          transition: 'backdrop-filter 0.3s ease, background-color 0.3s ease, border-color 0.3s ease',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          backgroundColor: scrolled ? 'rgba(15,23,42,0.85)' : 'transparent',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        }}
      >
        <nav className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            className="flex items-center gap-1.5 group"
            style={{ fontSize: 18, fontWeight: 600, color: '#F8FAFC', textDecoration: 'none' }}
          >
            <span style={{ color: '#7EF0A2' }}>◆</span>
            <span>AapoApp</span>
          </a>

          {/* Center links — desktop */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                style={{ fontSize: 14, color: '#CBD5E1', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#F8FAFC')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#CBD5E1')}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA — desktop */}
          <div className="hidden md:block">
            <CalendlyButton
              className="cursor-none"
              style={{
                border: '1px solid rgba(255,255,255,0.20)',
                color: '#F8FAFC',
                padding: '8px 18px',
                borderRadius: 8,
                fontSize: 14,
                background: 'transparent',
                transition: 'border-color 0.2s, background 0.2s',
                display: 'inline-flex',
                alignItems: 'center',
              } as React.CSSProperties}
              onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.40)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
              }}
              onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.20)'
                e.currentTarget.style.background = 'transparent'
              }}
            >
              Book a free audit
            </CalendlyButton>
          </div>

          {/* Hamburger — mobile */}
          <button
            className="md:hidden text-[#CBD5E1] cursor-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 md:hidden"
              style={{ background: 'rgba(0,0,0,0.4)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-50 md:hidden"
              style={{
                width: 280,
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                background: 'rgba(15,23,42,0.95)',
                borderLeft: '1px solid rgba(255,255,255,0.06)',
                padding: '80px 32px 40px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <button
                className="absolute top-5 right-5 text-[#64748B] cursor-none"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>

              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{
                    fontSize: 18,
                    color: '#CBD5E1',
                    textDecoration: 'none',
                    padding: '12px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    display: 'block',
                  }}
                >
                  {link.label}
                </a>
              ))}

              <CalendlyButton
                className="cursor-none mt-6"
                style={{
                  background: 'linear-gradient(135deg, #2563EB, #7EF0A2)',
                  color: '#0F172A',
                  padding: '14px 24px',
                  borderRadius: 10,
                  fontSize: 15,
                  fontWeight: 600,
                  textAlign: 'center',
                  display: 'block',
                  border: 'none',
                } as React.CSSProperties}
              >
                Book a free audit
              </CalendlyButton>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
