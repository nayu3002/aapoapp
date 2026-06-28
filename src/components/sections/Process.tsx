'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Search, Cpu, Zap } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import FadeUp from '@/components/animations/FadeUp'

const steps = [
  {
    number: '01',
    icon: <Search size={22} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Free Audit',
    body: 'We spend 30 minutes mapping every manual task your team does. You get a clear breakdown of what can be automated and what it saves — before spending a dollar.',
  },
  {
    number: '02',
    icon: <Cpu size={22} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Build + Test',
    body: 'We design and build the automation in n8n. You see everything as it\'s built. Tested on real data before anything goes live. Typical timeline: 1–2 weeks.',
  },
  {
    number: '03',
    icon: <Zap size={22} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.15)',
    title: 'Live + Supported',
    body: 'You go live. We monitor, maintain, and fix anything that breaks — that\'s what the retainer covers. You never touch it.',
  },
]

export default function Process() {
  const lineRef = useRef<SVGLineElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section id="process" style={{ padding: '140px 24px' }} ref={sectionRef}>
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>How It Works</Badge>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.025em', lineHeight: 1.15, marginTop: 20, maxWidth: 520 }}>
            From conversation to
            <br />running in 2 weeks.
          </h2>
        </FadeUp>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:block relative mt-16">
          {/* SVG connecting line */}
          <svg
            className="absolute top-8 left-0 w-full"
            height="2"
            style={{ zIndex: 0 }}
            preserveAspectRatio="none"
          >
            <motion.line
              ref={lineRef}
              x1="16.66%"
              y1="1"
              x2="83.33%"
              y2="1"
              stroke="rgba(255,255,255,0.10)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: 'easeInOut' }}
            />
          </svg>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40, position: 'relative', zIndex: 1 }}>
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {/* Icon circle */}
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    background: step.iconBg,
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 20,
                  }}
                >
                  {step.icon}
                </div>
                <p style={{ fontSize: 12, color: '#64748B', fontWeight: 500, marginBottom: 8 }}>
                  Step {step.number}
                </p>
                <h3 style={{ fontSize: 20, fontWeight: 600, color: '#F8FAFC', marginBottom: 10 }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: 15, color: '#CBD5E1', lineHeight: 1.7 }}>{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical */}
        <div className="md:hidden mt-12" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ display: 'flex', gap: 20 }}
            >
              <div style={{ flexShrink: 0 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: step.iconBg,
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {step.icon}
                </div>
              </div>
              <div>
                <p style={{ fontSize: 12, color: '#64748B', fontWeight: 500, marginBottom: 6 }}>Step {step.number}</p>
                <h3 style={{ fontSize: 20, fontWeight: 600, color: '#F8FAFC', marginBottom: 8 }}>{step.title}</h3>
                <p style={{ fontSize: 15, color: '#CBD5E1', lineHeight: 1.7 }}>{step.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
