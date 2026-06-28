'use client'

import { motion } from 'framer-motion'
import Badge from '@/components/ui/Badge'
import FadeUp from '@/components/animations/FadeUp'
import CountUp from '@/components/animations/CountUp'

const proofStats = [
  { value: 0, suffix: ' hrs', label: 'Manual lead\nresearch per week' },
  { value: 20, suffix: ' min', label: 'To qualify\nand route a lead' },
  { value: 3, suffix: 'x', label: 'More replies\nthan before' },
]

const toolTags = ['n8n', 'Clay', 'Apollo', 'HubSpot', 'OpenAI']

export default function Proof() {
  return (
    <section id="results" style={{ padding: '140px 24px' }}>
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>Track Record</Badge>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.025em', lineHeight: 1.15, marginTop: 20, maxWidth: 600 }}>
            Built and running
            <br />before AapoApp existed.
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p style={{ fontSize: 18, color: '#CBD5E1', lineHeight: 1.75, marginTop: 16, maxWidth: 520 }}>
            Before starting AapoApp, we built AI systems in-house at a US-based outbound agency. Here&apos;s one that runs today.
          </p>
        </FadeUp>

        {/* Large proof card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            background: '#1E293B',
            border: '1px solid rgba(37,99,235,0.25)',
            borderRadius: 20,
            padding: 48,
            marginTop: 48,
            boxShadow: '0 0 60px rgba(37,99,235,0.07)',
          }}
        >
          {/* 3 stats row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 32 }}>
            {proofStats.map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: 44, fontWeight: 600, color: '#7EF0A2', lineHeight: 1 }}>
                  {s.value === 0 ? (
                    <span>0 hrs</span>
                  ) : (
                    <CountUp to={s.value} suffix={s.suffix} duration={1.2} />
                  )}
                </div>
                <p style={{ fontSize: 13, color: '#CBD5E1', marginTop: 8, lineHeight: 1.5, whiteSpace: 'pre-line' }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', margin: '32px 0' }} />

          {/* Bottom: case study */}
          <div>
            {/* Type badge */}
            <span style={{
              background: 'rgba(37,99,235,0.15)',
              border: '1px solid rgba(37,99,235,0.30)',
              color: '#93C5FD',
              fontSize: 12,
              fontWeight: 500,
              padding: '4px 10px',
              borderRadius: 100,
              display: 'inline-block',
              marginBottom: 14,
            }}>
              AI Lead Machine
            </span>

            <h3 style={{ fontSize: 20, fontWeight: 600, color: '#F8FAFC', marginBottom: 10 }}>
              AI Lead Machine — Outbound Agency
            </h3>

            <p style={{ fontSize: 15, color: '#CBD5E1', lineHeight: 1.7, maxWidth: 640 }}>
              Pulls leads from multiple sources, enriches with company data, scores by fit, assigns to the right rep, and sends a personalised first email — without a human touching it.
            </p>

            {/* Tool tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 20 }}>
              {toolTags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    border: '1px solid rgba(255,255,255,0.08)',
                    fontSize: 12,
                    color: '#64748B',
                    padding: '4px 12px',
                    borderRadius: 100,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Attribution */}
            <p style={{ fontSize: 13, color: '#475569', marginTop: 24 }}>
              Built in-house at a US-based outbound cold email agency · 2024
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
