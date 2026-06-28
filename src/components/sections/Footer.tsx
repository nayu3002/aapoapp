'use client'

import { ExternalLink } from 'lucide-react'
import CalendlyButton from '@/components/ui/CalendlyButton'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Process',  href: '#process' },
  { label: 'Results',  href: '#results' },
]

const linkStyle: React.CSSProperties = {
  fontSize: 14,
  color: '#64748B',
  textDecoration: 'none',
  transition: 'color 0.2s',
  display: 'block',
}

export default function Footer() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '48px 24px 0',
      }}
    >
      <div
        className="max-w-[1280px] mx-auto"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 48,
        }}
      >
        {/* LEFT — Logo & Description */}
        <div>
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            style={{ fontSize: 18, fontWeight: 600, color: '#F8FAFC', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <span style={{ color: '#7EF0A2' }}>◆</span> AapoApp
          </a>
          <p style={{ fontSize: 14, color: '#64748B', marginTop: 12, lineHeight: 1.6 }}>
            AI systems that run your business
            <br />while you focus on growing it.
          </p>
          <p style={{ fontSize: 13, color: '#475569', marginTop: 12, lineHeight: 1.6, fontStyle: 'italic' }}>
            Named after the Marathi word आपोआप,
            <br />meaning &quot;automatically.&quot;
          </p>
        </div>

        {/* CENTER — Nav Links */}
        <div>
          <p style={{ fontSize: 12, color: '#334155', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>
            Navigate
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                style={linkStyle}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#CBD5E1')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#64748B')}
              >
                {link.label}
              </a>
            ))}
            <CalendlyButton
              className="cursor-none"
              style={{
                ...linkStyle,
                display: 'inline-block',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'none',
                textAlign: 'left',
              } as React.CSSProperties}
            >
              Book a Call
            </CalendlyButton>
          </div>
        </div>

        {/* RIGHT — Contact */}
        <div>
          <p style={{ fontSize: 12, color: '#334155', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>
            Contact
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <a
              href="mailto:hello@aapoapp.com"
              style={linkStyle}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#CBD5E1')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#64748B')}
            >
              hello@aapoapp.com
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...linkStyle, display: 'flex', alignItems: 'center', gap: 8 }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#CBD5E1')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#64748B')}
            >
              <ExternalLink size={15} />
              LinkedIn
            </a>
            <CalendlyButton
              className="cursor-none"
              style={{
                ...linkStyle,
                display: 'inline-block',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'none',
                textAlign: 'left',
              } as React.CSSProperties}
            >
              Book audit →
            </CalendlyButton>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div
        className="max-w-[1280px] mx-auto"
        style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          marginTop: 40,
          paddingTop: 24,
          paddingBottom: 32,
          textAlign: 'center',
        }}
      >
        <p style={{ fontSize: 13, color: '#475569' }}>
          © 2025 AapoApp. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
