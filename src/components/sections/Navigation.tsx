'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, Globe, Code, Zap, TrendingUp } from 'lucide-react'
import CalendlyButton from '@/components/ui/CalendlyButton'

/* ─── Data ─── */
const serviceColumns = [
  {
    icon: <Zap size={16} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    label: 'AI & Automation',
    href: '/services/ai-automation',
    items: [
      { label: 'n8n Automation',        href: '/services/ai-automation' },
      { label: 'Make Automation',        href: '/services/ai-automation' },
      { label: 'AI Agents',             href: '/services/ai-automation' },
      { label: 'CRM Automation',        href: '/services/ai-automation' },
      { label: 'Workflow Automation',   href: '/services/ai-automation' },
      { label: 'Document Processing',   href: '/services/ai-automation' },
      { label: 'Reporting Automation',  href: '/services/ai-automation' },
    ],
  },
  {
    icon: <TrendingUp size={16} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    label: 'Growth Systems',
    href: '/services/growth-systems',
    items: [
      { label: 'Cold Email Growth System', href: '/services/cold-email-growth-system' },
      { label: 'Cold Email Infrastructure', href: '/services/growth-systems' },
      { label: 'CRM Setup',             href: '/services/growth-systems' },
      { label: 'Lead Capture',          href: '/services/growth-systems' },
      { label: 'Follow-up Automation',  href: '/services/growth-systems' },
      { label: 'Analytics Dashboards',  href: '/services/growth-systems' },
    ],
  },
  {
    icon: <Globe size={16} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    label: 'Websites',
    href: '/services/websites',
    items: [
      { label: 'Business Websites',     href: '/services/websites' },
      { label: 'Landing Pages',         href: '/services/websites' },
      { label: 'Service Pages',         href: '/services/websites' },
      { label: 'Corporate Websites',    href: '/services/websites' },
      { label: 'E-commerce',            href: '/services/websites' },
    ],
  },
  {
    icon: <Code size={16} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    label: 'Custom Software',
    href: '/services/custom-software',
    items: [
      { label: 'Dashboards',            href: '/services/custom-software' },
      { label: 'Client Portals',        href: '/services/custom-software' },
      { label: 'Admin Panels',          href: '/services/custom-software' },
      { label: 'Internal Tools',        href: '/services/custom-software' },
      { label: 'Business Systems',      href: '/services/custom-software' },
    ],
  },
]

const navLinks = [
  { label: 'Services',    href: '/services',    hasMenu: true },
  { label: 'Industries',  href: '/industries',  hasMenu: false },
  { label: 'Portfolio',   href: '/portfolio',   hasMenu: false },
  { label: 'About',       href: '/about',       hasMenu: false },
  { label: 'Blog',        href: '/blog',        hasMenu: false },
  { label: 'Contact',     href: '/contact',     hasMenu: false },
]

/* ─── Component ─── */
export default function Navigation() {
  const [scrolled,    setScrolled]    = useState(false)
  const [scrollY,     setScrollY]     = useState(0)
  const [menuOpen,    setMenuOpen]    = useState(false)
  const [megaOpen,    setMegaOpen]    = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(false)
  const megaRef = useRef<HTMLDivElement>(null)
  const megaTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrollY(y)
      setScrolled(y > 60)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Close mega menu on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const openMega  = () => { if (megaTimeout.current) clearTimeout(megaTimeout.current); setMegaOpen(true) }
  const closeMega = () => { megaTimeout.current = setTimeout(() => setMegaOpen(false), 120) }

  const linkBase: React.CSSProperties = {
    fontSize: 14,
    color: '#CBD5E1',
    textDecoration: 'none',
    transition: 'color 0.2s',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    background: 'none',
    border: 'none',
    cursor: 'none',
    padding: 0,
    fontFamily: 'inherit',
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
          backgroundColor: scrolled ? 'rgba(15,23,42,0.88)' : 'transparent',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
          paddingLeft: '5%',
          paddingRight: '5%',
        }}
      >
        <nav
          className="max-w-[1280px] mx-auto h-16 flex items-center justify-between"
          ref={megaRef}
        >
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-1.5"
            style={{ fontSize: 18, fontWeight: 600, color: '#F8FAFC', textDecoration: 'none' }}
          >
            <span style={{ color: '#7EF0A2' }}>◆</span>
            <span>AapoApp</span>
          </a>

          {/* Center links — desktop */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) =>
              link.hasMenu ? (
                <div
                  key={link.href}
                  style={{ position: 'relative' }}
                  onMouseEnter={openMega}
                  onMouseLeave={closeMega}
                >
                  <button
                    style={linkBase}
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#F8FAFC')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#CBD5E1')}
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      style={{
                        transition: 'transform 0.2s',
                        transform: megaOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    />
                  </button>
                </div>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  style={linkBase}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#F8FAFC')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#CBD5E1')}
                >
                  {link.label}
                </a>
              )
            )}
          </div>

          {/* CTA — desktop */}
          <div className="hidden md:block">
            <CalendlyButton
              className="cursor-none btn-gradient"
              style={{
                color: '#0F172A',
                padding: '9px 20px',
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 600,
                border: 'none',
                display: 'inline-flex',
                alignItems: 'center',
              } as React.CSSProperties}
            >
              Book an Automation Audit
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

        {/* Mega-menu panel — desktop */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.25, 0.1, 0.25, 1] }}
              onMouseEnter={openMega}
              onMouseLeave={closeMega}
              className="hidden md:block"
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                background: 'rgba(15,23,42,0.96)',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                paddingLeft: '5%',
                paddingRight: '5%',
              }}
            >
              <div
                className="max-w-[1280px] mx-auto py-8"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 32,
                }}
              >
                {serviceColumns.map((col, ci) => (
                  <div key={ci}>
                    {/* Column header */}
                    <a
                      href={col.href}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        textDecoration: 'none',
                        marginBottom: 14,
                      }}
                    >
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 8,
                          background: col.iconBg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {col.icon}
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#F8FAFC' }}>
                        {col.label}
                      </span>
                    </a>

                    {/* Sub-items */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      {col.items.map((item, ii) => (
                        <a
                          key={ii}
                          href={item.href}
                          style={{
                            fontSize: 13,
                            color: '#64748B',
                            textDecoration: 'none',
                            padding: '6px 0',
                            transition: 'color 0.15s',
                            display: 'block',
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = '#CBD5E1')}
                          onMouseLeave={(e) => (e.currentTarget.style.color = '#64748B')}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 md:hidden"
              style={{ background: 'rgba(0,0,0,0.5)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-50 md:hidden"
              style={{
                width: 300,
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                background: 'rgba(15,23,42,0.98)',
                borderLeft: '1px solid rgba(255,255,255,0.07)',
                padding: '80px 5% 40px',
                display: 'flex',
                flexDirection: 'column',
                gap: 0,
                overflowY: 'auto',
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

              {/* Logo in drawer */}
              <a
                href="/"
                style={{ fontSize: 17, fontWeight: 600, color: '#F8FAFC', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 32 }}
                onClick={() => setMenuOpen(false)}
              >
                <span style={{ color: '#7EF0A2' }}>◆</span>
                AapoApp
              </a>

              {/* Nav items */}
              {navLinks.map((link) =>
                link.hasMenu ? (
                  <div key={link.href}>
                    <button
                      onClick={() => setMobileExpanded(!mobileExpanded)}
                      style={{
                        width: '100%',
                        background: 'none',
                        border: 'none',
                        borderBottom: '1px solid rgba(255,255,255,0.06)',
                        padding: '14px 0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: 16,
                        color: '#CBD5E1',
                        cursor: 'none',
                        textAlign: 'left',
                        fontFamily: 'inherit',
                      }}
                    >
                      {link.label}
                      <ChevronDown
                        size={16}
                        style={{
                          transition: 'transform 0.2s',
                          transform: mobileExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        }}
                      />
                    </button>
                    <AnimatePresence>
                      {mobileExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          style={{ overflow: 'hidden' }}
                        >
                          {serviceColumns.map((col, ci) => (
                            <div key={ci} style={{ padding: '12px 0' }}>
                              <p style={{ fontSize: 11, color: '#334155', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, paddingLeft: 12 }}>
                                {col.label}
                              </p>
                              {col.items.map((item, ii) => (
                                <a
                                  key={ii}
                                  href={item.href}
                                  onClick={() => setMenuOpen(false)}
                                  style={{
                                    display: 'block',
                                    fontSize: 14,
                                    color: '#64748B',
                                    textDecoration: 'none',
                                    padding: '6px 12px',
                                  }}
                                >
                                  {item.label}
                                </a>
                              ))}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      fontSize: 16,
                      color: '#CBD5E1',
                      textDecoration: 'none',
                      padding: '14px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.06)',
                      display: 'block',
                    }}
                  >
                    {link.label}
                  </a>
                )
              )}

              <CalendlyButton
                className="cursor-none btn-gradient mt-8"
                style={{
                  color: '#0F172A',
                  padding: '14px 5%',
                  borderRadius: 10,
                  fontSize: 15,
                  fontWeight: 600,
                  textAlign: 'center',
                  display: 'block',
                  border: 'none',
                  width: '100%',
                } as React.CSSProperties}
              >
                Book an Automation Audit
              </CalendlyButton>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
