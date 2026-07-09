'use client'

import { motion } from 'framer-motion'
import { Search, FileText, Code, TestTube, Eye, TrendingUp } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'
import Badge from '@/components/ui/Badge'

const steps = [
  {
    number: '01',
    icon: <Search size={18} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Identify the repetitive workflow',
    description: 'Pinpoint what is slow, manual, or easy to forget — lead capture, follow-up, reporting, document processing, CRM updates, or booking.',
  },
  {
    number: '02',
    icon: <FileText size={18} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    title: 'Map the tools and data involved',
    description: 'Understand which tools, data sources, and people are part of the workflow before writing a single line of automation.',
  },
  {
    number: '03',
    icon: <Code size={18} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Build the automation',
    description: 'Construct the workflow in n8n, Make, or via custom code — with clean logic, proper error handling, and documented steps.',
  },
  {
    number: '04',
    icon: <TestTube size={18} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    title: 'Test with real scenarios',
    description: 'Run the automation against actual business data and edge cases before going live. No surprises after launch.',
  },
  {
    number: '05',
    icon: <Eye size={18} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Monitor and improve',
    description: 'Track what is working, fix what breaks, and refine the workflow as your business evolves — not just once at launch.',
  },
  {
    number: '06',
    icon: <TrendingUp size={18} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    title: 'Expand when it makes sense',
    description: 'Once one workflow runs reliably, we identify the next area to improve — whether that means more automations, growth systems, or custom software.',
  },
]

export default function WorkflowJourney() {
  return (
    <section style={{ padding: '120px 5%' }}>
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>How It Works</Badge>
        </FadeUp>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: 64,
            alignItems: 'start',
            marginTop: 24,
          }}
        >
          {/* Left — copy */}
          <div>
            <FadeUp delay={0.1}>
              <h2
                style={{
                  fontSize: 'clamp(28px, 4vw, 48px)',
                  fontWeight: 600,
                  color: '#F8FAFC',
                  letterSpacing: '-0.025em',
                  lineHeight: 1.15,
                  maxWidth: 500,
                }}
              >
                Start With One Workflow.{' '}
                <span style={{ color: '#7EF0A2' }}>Expand When It Makes Sense.</span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p
                style={{
                  fontSize: 17,
                  color: '#CBD5E1',
                  lineHeight: 1.75,
                  marginTop: 20,
                  maxWidth: 460,
                }}
              >
                You do not need a large software project on day one. Most businesses start with one workflow that is slow, repetitive, or easy to forget. Once that workflow runs reliably, we improve and expand the system over time.
              </p>
            </FadeUp>
          </div>

          {/* Right — 6 steps in 2-column grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 12,
            }}
          >
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                style={{
                  background: '#1E293B',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 14,
                  padding: 28,
                }}
              >
                {/* Number + icon row */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 14,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: '#334155',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {step.number}
                  </span>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 9,
                      background: step.iconBg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {step.icon}
                  </div>
                </div>

                <h3
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#F8FAFC',
                    marginBottom: 8,
                    lineHeight: 1.35,
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ fontSize: 12, color: '#64748B', lineHeight: 1.65 }}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
