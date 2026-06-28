'use client'

import { motion } from 'framer-motion'
import Badge from '@/components/ui/Badge'
import FadeUp from '@/components/animations/FadeUp'

const stackItems = [
  { label: 'n8n' },
  { label: 'Make' },
  { label: 'Zapier' },
  { label: 'Notion' },
  { label: 'Slack' },
  { label: 'HubSpot' },
  { label: 'Airtable' },
  { label: 'OpenAI' },
]

const tagStyle = {
  border: '1px solid rgba(255,255,255,0.10)',
  background: 'transparent',
  fontSize: 12,
  color: '#64748B',
  padding: '4px 10px',
  borderRadius: 100,
  display: 'inline-block',
}

const cellBase: React.CSSProperties = {
  background: '#1E293B',
  border: '1px solid rgba(255,255,255,0.07)',
  borderRadius: 16,
  padding: 28,
  overflow: 'hidden',
  transition: 'border-color 0.2s, background 0.2s',
}

function BentoCell({
  children,
  style,
  delay = 0,
}: {
  children: React.ReactNode
  style?: React.CSSProperties
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -4 }}
      style={{ ...cellBase, ...style }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'rgba(255,255,255,0.13)'
        el.style.background = '#1F2F45'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'rgba(255,255,255,0.07)'
        el.style.background = '#1E293B'
      }}
    >
      {children}
    </motion.div>
  )
}

const eyebrow = (text: string) => (
  <p style={{ fontSize: 11, fontWeight: 500, color: '#7EF0A2', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
    {text}
  </p>
)

export default function Solutions() {
  return (
    <section id="services" style={{ padding: '140px 24px' }}>
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>What We Build</Badge>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.025em', lineHeight: 1.15, marginTop: 20, maxWidth: 600 }}>
            The work that shouldn&apos;t<br />need your team.
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p style={{ fontSize: 18, color: '#CBD5E1', lineHeight: 1.75, marginTop: 16, maxWidth: 560 }}>
            Custom AI systems built on n8n, Make, and Claude that connect your existing tools and run the workflows your team keeps doing manually.
          </p>
        </FadeUp>

        {/* Bento Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: 12,
            marginTop: 56,
          }}
          className="bento-grid"
        >
          {/* Cell A — 4 cols */}
          <BentoCell style={{ gridColumn: 'span 4' }} delay={0}>
            {eyebrow('01 — Reporting')}
            <h3 style={{ fontSize: 22, fontWeight: 600, color: '#F8FAFC', lineHeight: 1.3, marginBottom: 12 }}>
              Every client gets a report. Zero effort.
            </h3>
            <p style={{ fontSize: 15, color: '#CBD5E1', lineHeight: 1.7, marginBottom: 20 }}>
              We pull from GA4, Meta, LinkedIn, and Google Ads. Every Monday, a branded PDF lands in each client&apos;s inbox. Written by AI. Sent automatically.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['GA4', 'Meta', 'LinkedIn', 'Google Ads'].map((t) => (
                <span key={t} style={tagStyle}>{t}</span>
              ))}
            </div>
          </BentoCell>

          {/* Cell B — 2 cols */}
          <BentoCell style={{ gridColumn: 'span 2' }} delay={0.07}>
            {eyebrow('Stack')}
            <h3 style={{ fontSize: 17, fontWeight: 600, color: '#F8FAFC', marginBottom: 16 }}>
              Your existing tools.
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 12px' }}>
              {stackItems.map((item) => (
                <span key={item.label} style={{ fontSize: 13, color: '#64748B', fontWeight: 500 }}>
                  {item.label}
                </span>
              ))}
            </div>
          </BentoCell>

          {/* Cell C — 2 cols */}
          <BentoCell style={{ gridColumn: 'span 2' }} delay={0.14}>
            {eyebrow('02 — Onboarding')}
            <h3 style={{ fontSize: 18, fontWeight: 600, color: '#F8FAFC', lineHeight: 1.35, marginBottom: 10 }}>
              New client ready in 30 seconds.
            </h3>
            <p style={{ fontSize: 14, color: '#CBD5E1', lineHeight: 1.7 }}>
              Contract signed triggers Slack channel, Notion workspace, CRM record, and welcome email — all in under a minute.
            </p>
          </BentoCell>

          {/* Cell D — 2 cols */}
          <BentoCell style={{ gridColumn: 'span 2' }} delay={0.21}>
            {eyebrow('03 — Approvals')}
            <h3 style={{ fontSize: 18, fontWeight: 600, color: '#F8FAFC', lineHeight: 1.35, marginBottom: 10 }}>
              Content approval without WhatsApp.
            </h3>
            <p style={{ fontSize: 14, color: '#CBD5E1', lineHeight: 1.7 }}>
              Clients click approve or reject in a branded portal. On approval, content auto-publishes. No thread needed.
            </p>
          </BentoCell>

          {/* Cell E — 2 cols */}
          <BentoCell style={{ gridColumn: 'span 2' }} delay={0.28}>
            {eyebrow('04 — Leads')}
            <h3 style={{ fontSize: 18, fontWeight: 600, color: '#F8FAFC', lineHeight: 1.35, marginBottom: 10 }}>
              Every lead followed up in 5 minutes.
            </h3>
            <p style={{ fontSize: 14, color: '#CBD5E1', lineHeight: 1.7 }}>
              All inbound unified into CRM. AI qualifies, assigns to a rep, and fires a personalised first email — automatically.
            </p>
          </BentoCell>
        </div>
      </div>

      {/* Responsive fix: collapse bento on mobile */}
      <style>{`
        @media (max-width: 768px) {
          .bento-grid {
            grid-template-columns: 1fr !important;
          }
          .bento-grid > * {
            grid-column: span 1 !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .bento-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .bento-grid > * {
            grid-column: span 1 !important;
          }
        }
      `}</style>
    </section>
  )
}
