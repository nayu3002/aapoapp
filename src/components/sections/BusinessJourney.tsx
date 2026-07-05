'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import FadeUp from '@/components/animations/FadeUp'
import Badge from '@/components/ui/Badge'

const journeySteps = [
  {
    number: '01',
    label: 'Digital Presence',
    description: 'Professional website that builds credibility and generates enquiries.',
    highlight: false,
  },
  {
    number: '02',
    label: 'Lead Capture',
    description: 'Contact forms, booking systems, and CRM to organise every enquiry.',
    highlight: false,
  },
  {
    number: '03',
    label: 'Automation',
    description: 'Remove repetitive work with workflows that run reliably in the background.',
    highlight: true,
  },
  {
    number: '04',
    label: 'Custom Software',
    description: 'Internal tools and dashboards built around the way your business operates.',
    highlight: false,
  },
  {
    number: '05',
    label: 'Long-term Growth',
    description: 'A technology partner that grows and improves alongside your business.',
    highlight: false,
  },
]

export default function BusinessJourney() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      style={{
        padding: '120px 24px',
        background: '#1E293B',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>The Journey</Badge>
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
            AapoApp grows with your business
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
            Most clients start with one need. The relationship naturally expands as
            their business grows and they discover what technology can do for them.
          </p>
        </FadeUp>

        {/* Journey steps */}
        <div ref={ref} style={{ marginTop: 56, position: 'relative' }}>
          {/* Connecting line — desktop */}
          <div
            className="hidden md:block"
            style={{
              position: 'absolute',
              top: 28,
              left: '10%',
              right: '10%',
              height: 1,
              background: 'rgba(255,255,255,0.08)',
              zIndex: 0,
            }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.5, ease: 'easeInOut' }}
              style={{
                height: '100%',
                background: 'linear-gradient(to right, #2563EB, #7EF0A2)',
                transformOrigin: 'left',
              }}
            />
          </div>

          <div
            className="flex flex-col md:grid md:grid-cols-5"
            style={{ gap: 24, position: 'relative', zIndex: 1 }}
          >
            {journeySteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + i * 0.12,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="flex md:flex-col gap-4 md:gap-0"
              >
                {/* Step number circle */}
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: step.highlight
                      ? 'linear-gradient(135deg, #2563EB, #7EF0A2)'
                      : '#0F172A',
                    border: step.highlight
                      ? 'none'
                      : '1px solid rgba(255,255,255,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginBottom: 16,
                  }}
                >
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: step.highlight ? '#0F172A' : '#64748B',
                    }}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <h3
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: '#F8FAFC',
                      marginBottom: 8,
                      lineHeight: 1.3,
                    }}
                  >
                    {step.label}
                  </h3>
                  <p
                    style={{
                      fontSize: 13,
                      color: '#64748B',
                      lineHeight: 1.65,
                    }}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
