'use client'

import { ArrowRight } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'
import Badge from '@/components/ui/Badge'
import CalendlyButton from '@/components/ui/CalendlyButton'

export default function FinalCTA() {
  return (
    <section style={{ padding: '160px 24px' }}>
      <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
        <FadeUp>
          <Badge>Get Started</Badge>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              fontWeight: 600,
              color: '#F8FAFC',
              letterSpacing: '-0.025em',
              lineHeight: 1.1,
              marginTop: 20,
            }}
          >
            Let&rsquo;s build something
            <br />
            <span style={{ color: '#7EF0A2' }}>that lasts.</span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p
            style={{
              fontSize: 18,
              color: '#CBD5E1',
              lineHeight: 1.75,
              marginTop: 20,
              maxWidth: 520,
              margin: '20px auto 0',
            }}
          >
            Book a Discovery Call — a 30-minute conversation about your business, your
            goals, and whether AapoApp is the right fit. No sales pitch.
            No commitment.
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div
            style={{
              marginTop: 36,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <CalendlyButton
              className="btn-gradient cursor-none"
              style={{
                color: '#0F172A',
                fontWeight: 600,
                padding: '16px 36px',
                borderRadius: 10,
                fontSize: 17,
                border: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                transition: 'opacity 0.2s, transform 0.15s',
              } as React.CSSProperties}
              onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
                (e.currentTarget as HTMLElement).style.opacity = '0.92';
                (e.currentTarget as HTMLElement).style.transform = 'scale(1.03)'
              }}
              onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
                (e.currentTarget as HTMLElement).style.opacity = '1';
                (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
              }}
            >
              Book a Discovery Call
            </CalendlyButton>

            <a
              href="/contact"
              style={{
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#CBD5E1',
                padding: '16px 28px',
                borderRadius: 10,
                fontSize: 16,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.30)'
                e.currentTarget.style.color = '#F8FAFC'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
                e.currentTarget.style.color = '#CBD5E1'
              }}
            >
              Send an Enquiry
              <ArrowRight size={16} />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
