'use client'

import { ExternalLink, Mail, Phone } from 'lucide-react'
import CalendlyButton from '@/components/ui/CalendlyButton'

const linkStyle: React.CSSProperties = {
  fontSize: 14,
  color: '#64748B',
  textDecoration: 'none',
  transition: 'color 0.2s',
  display: 'block',
  lineHeight: 1.6,
}

const colHeadStyle: React.CSSProperties = {
  fontSize: 11,
  color: '#334155',
  fontWeight: 600,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  marginBottom: 16,
}

function FooterLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      style={linkStyle}
      onMouseEnter={(e) => (e.currentTarget.style.color = '#CBD5E1')}
      onMouseLeave={(e) => (e.currentTarget.style.color = '#64748B')}
    >
      {children}
    </a>
  )
}

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '64px 24px 0',
      }}
    >
      <div className="max-w-[1280px] mx-auto">
        {/* 5-column grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 48,
          }}
        >
          {/* Col 1 — Company */}
          <div style={{ maxWidth: 240 }}>
            <a
              href="/"
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: '#F8FAFC',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                marginBottom: 14,
              }}
            >
              <span style={{ color: '#7EF0A2' }}>◆</span> AapoApp
            </a>
            <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.7 }}>
              A digital transformation company helping businesses establish their
              digital presence, streamline operations, and scale.
            </p>
            <p style={{ fontSize: 13, color: '#475569', marginTop: 10, lineHeight: 1.6, fontStyle: 'italic' }}>
              Named after the Marathi word आपोआप,
              <br />meaning &ldquo;automatically.&rdquo;
            </p>
          </div>

          {/* Col 2 — Services */}
          <div>
            <p style={colHeadStyle}>Services</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <FooterLink href="/services/websites">Websites</FooterLink>
              <FooterLink href="/services/custom-software">Custom Software</FooterLink>
              <FooterLink href="/services/ai-automation">AI &amp; Automation</FooterLink>
              <FooterLink href="/services/growth-systems">Growth Systems</FooterLink>
              <FooterLink href="/services">All Services</FooterLink>
            </div>
          </div>

          {/* Col 3 — Industries */}
          <div>
            <p style={colHeadStyle}>Industries</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <FooterLink href="/industries/financial-advisors">Financial Advisors</FooterLink>
              <FooterLink href="/industries/healthcare">Healthcare</FooterLink>
              <FooterLink href="/industries/restaurants">Restaurants</FooterLink>
              <FooterLink href="/industries/agencies">Agencies</FooterLink>
              <FooterLink href="/industries/startups">Startups</FooterLink>
              <FooterLink href="/industries">View All</FooterLink>
            </div>
          </div>

          {/* Col 4 — Company */}
          <div>
            <p style={colHeadStyle}>Company</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <FooterLink href="/about">About</FooterLink>
              <FooterLink href="/portfolio">Portfolio</FooterLink>
              <FooterLink href="/blog">Blog</FooterLink>
              <FooterLink href="/contact">Contact</FooterLink>
            </div>
          </div>

          {/* Col 5 — Contact */}
          <div>
            <p style={colHeadStyle}>Contact</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a
                href="mailto:nayan@aapoapp.com"
                style={{ ...linkStyle, display: 'flex', alignItems: 'center', gap: 8 }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#CBD5E1')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#64748B')}
              >
                <Mail size={14} style={{ flexShrink: 0 }} />
                nayan@aapoapp.com
              </a>
              <a
                href="https://wa.me/919960652844"
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...linkStyle, display: 'flex', alignItems: 'center', gap: 8 }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#CBD5E1')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#64748B')}
              >
                <Phone size={14} style={{ flexShrink: 0 }} />
                +91 99606 52844
              </a>
              <a
                href="https://www.linkedin.com/in/nayanvaid/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...linkStyle, display: 'flex', alignItems: 'center', gap: 8 }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#CBD5E1')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#64748B')}
              >
                <ExternalLink size={14} style={{ flexShrink: 0 }} />
                LinkedIn
              </a>
              <CalendlyButton
                className="cursor-none"
                style={{
                  ...linkStyle,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'none',
                  textAlign: 'left',
                  color: '#7EF0A2',
                  fontWeight: 500,
                } as React.CSSProperties}
              >
                Book a Discovery Call →
              </CalendlyButton>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.05)',
            marginTop: 56,
            paddingTop: 24,
            paddingBottom: 32,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <p style={{ fontSize: 13, color: '#475569' }}>
            © {new Date().getFullYear()} AapoApp. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 20 }}>
            <a
              href="/privacy"
              style={{ fontSize: 13, color: '#475569', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#64748B')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#475569')}
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              style={{ fontSize: 13, color: '#475569', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#64748B')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#475569')}
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
