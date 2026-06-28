'use client'

import { motion } from 'framer-motion'
import Badge from '@/components/ui/Badge'
import FadeUp from '@/components/animations/FadeUp'
import CalendlyButton from '@/components/ui/CalendlyButton'

export default function FinalCTA() {
  return (
    <section style={{ padding: '160px 24px' }}>
      <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
        <FadeUp>
          <Badge>Ready to Start</Badge>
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
            Find out what&apos;s costing
            <br />your team the most time.
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p
            style={{
              fontSize: 18,
              color: '#CBD5E1',
              lineHeight: 1.75,
              marginTop: 20,
            }}
          >
            Book a free 30-minute audit. We&apos;ll map every manual task in your workflow and show you exactly where AI steps in. No pitch. No obligation. Just a clear picture.
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div style={{ marginTop: 36, display: 'flex', justifyContent: 'center' }}>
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
                transition: 'opacity 0.2s, transform 0.2s',
              } as React.CSSProperties}
              onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.opacity = '0.92'
                e.currentTarget.style.transform = 'scale(1.03)'
              }}
              onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.opacity = '1'
                e.currentTarget.style.transform = 'scale(1)'
              }}
            >
              Book your free audit →
            </CalendlyButton>
          </div>

          <p style={{ fontSize: 14, color: '#64748B', marginTop: 16 }}>
            30 minutes · Free · No commitment · Responds within 24hrs
          </p>
        </FadeUp>
      </div>
    </section>
  )
}
