'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'
import Badge from '@/components/ui/Badge'

/**
 * ExampleSystems — replaces portfolio/proof placeholder
 *
 * Per brand principles: Never fabricate metrics, case studies, or client results.
 * These are illustrative examples of systems AapoApp can design and build.
 * Real case studies will be added to portfolio.ts as projects complete.
 */

const examples = [
  {
    category: 'AI & Automation',
    title: 'Lead capture to CRM automation',
    description: 'New leads from forms, ads, or email automatically flow into the CRM with the correct pipeline stage, tags, and a follow-up task assigned.',
  },
  {
    category: 'Growth Systems',
    title: 'Cold email reply management system',
    description: 'Positive replies, objections, bounces, and out-of-office messages are classified and routed automatically — the right action happens without manual checking.',
  },
  {
    category: 'AI & Automation',
    title: 'Missed follow-up prevention workflow',
    description: 'Leads that go quiet for a set period automatically trigger a follow-up task or message — no one falls through the cracks because someone forgot to check.',
  },
  {
    category: 'AI & Automation',
    title: 'Website enquiry to follow-up workflow',
    description: 'Every contact form submission triggers an instant confirmation, a CRM entry, and a follow-up sequence — without any manual intervention.',
  },
  {
    category: 'Growth Systems',
    title: 'Weekly reporting dashboard',
    description: 'A dashboard that summarises pipeline activity, outreach metrics, and team performance — built automatically from data that already exists in your tools.',
  },
  {
    category: 'AI & Automation',
    title: 'Document processing automation',
    description: 'Invoices, contracts, or application forms are parsed, key data extracted, and routed to the right place — reducing manual data entry.',
  },
  {
    category: 'Custom Software',
    title: 'Client onboarding workflow',
    description: 'When a contract is signed, a structured onboarding process begins — documents collected, kickoff scheduled, CRM updated, and welcome sequence triggered.',
  },
  {
    category: 'Custom Software',
    title: 'Internal operations dashboard',
    description: 'A centralised view of tasks, deadlines, client status, and team activity — replacing the spreadsheet maze that most small teams rely on.',
  },
]

const categoryColor: Record<string, { bg: string; text: string }> = {
  'AI & Automation': { bg: 'rgba(37,99,235,0.12)', text: '#93C5FD' },
  'Growth Systems':  { bg: 'rgba(126,240,162,0.1)', text: '#7EF0A2' },
  'Custom Software': { bg: 'rgba(37,99,235,0.12)', text: '#93C5FD' },
}

export default function Proof() {
  return (
    <section id="results" style={{ padding: '120px 5%' }}>
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>Example Systems</Badge>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 48px)',
              fontWeight: 600,
              color: '#F8FAFC',
              letterSpacing: '-0.025em',
              lineHeight: 1.15,
              marginTop: 20,
              maxWidth: 600,
            }}
          >
            Example systems AapoApp can build
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p
            style={{
              fontSize: 18,
              color: '#CBD5E1',
              lineHeight: 1.75,
              marginTop: 16,
              maxWidth: 520,
            }}
          >
            Real case studies will be added as projects complete. For now, here are examples of practical systems AapoApp designs and builds — with clear business context behind each.
          </p>
        </FadeUp>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 16,
            marginTop: 48,
          }}
        >
          {examples.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -3 }}
              style={{
                background: '#1E293B',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 16,
                padding: '24px 5% 20px',
                transition: 'border-color 0.2s, background 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'rgba(255,255,255,0.13)'
                el.style.background = '#263347'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'rgba(255,255,255,0.07)'
                el.style.background = '#1E293B'
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  fontSize: 11,
                  fontWeight: 500,
                  color: categoryColor[item.category]?.text ?? '#94A3B8',
                  background: categoryColor[item.category]?.bg ?? 'rgba(255,255,255,0.06)',
                  padding: '3px 10px',
                  borderRadius: 100,
                  marginBottom: 14,
                  letterSpacing: '0.03em',
                }}
              >
                {item.category}
              </span>
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: '#F8FAFC',
                  marginBottom: 10,
                  lineHeight: 1.35,
                }}
              >
                {item.title}
              </h3>
              <p style={{ fontSize: 13, color: '#64748B', lineHeight: 1.7 }}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <FadeUp delay={0.2}>
          <p
            style={{
              fontSize: 12,
              color: '#334155',
              fontStyle: 'italic',
              marginTop: 28,
              textAlign: 'center',
            }}
          >
            These are illustrative examples — not completed client case studies.
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div style={{ marginTop: 16, textAlign: 'center' }}>
            <a
              href="/portfolio"
              style={{
                fontSize: 14,
                color: '#64748B',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#CBD5E1')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#64748B')}
            >
              View portfolio page
              <ArrowRight size={14} />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
