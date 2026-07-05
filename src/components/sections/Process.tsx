'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Search, FileText, Palette, Code, TestTube, Rocket, Wrench } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import FadeUp from '@/components/animations/FadeUp'

const steps = [
  {
    number: '01',
    icon: <Search size={20} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Discovery',
    body: 'We start by understanding your business — your goals, workflows, and what success looks like. This shapes every decision that follows.',
  },
  {
    number: '02',
    icon: <FileText size={20} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Planning',
    body: 'We produce a clear project plan with scope, milestones, timeline, and responsibilities. No surprises.',
  },
  {
    number: '03',
    icon: <Palette size={20} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    title: 'Design',
    body: 'Designs are reviewed and approved before development starts. You see exactly what you are getting.',
  },
  {
    number: '04',
    icon: <Code size={20} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Development',
    body: 'We build in structured sprints with regular check-ins. Clean code, documented architecture, version-controlled from day one.',
  },
  {
    number: '05',
    icon: <TestTube size={20} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Testing',
    body: 'Thorough testing across devices, browsers, and edge cases. Nothing ships without passing our quality checklist.',
  },
  {
    number: '06',
    icon: <Rocket size={20} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    title: 'Launch',
    body: 'Deployment to production with monitoring in place. Launch support to catch and resolve any issues immediately.',
  },
  {
    number: '07',
    icon: <Wrench size={20} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Support',
    body: 'Ongoing maintenance, improvements, and support. The first project is the beginning of the relationship.',
  },
]

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section id="process" style={{ padding: '120px 24px' }} ref={sectionRef}>
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>How We Work</Badge>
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
              maxWidth: 560,
            }}
          >
            A structured process for every project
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
            Every project follows the same seven steps. This consistency is what
            makes outcomes predictable and quality reliable.
          </p>
        </FadeUp>

        {/* Steps grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 16,
            marginTop: 56,
          }}
        >
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.15 + i * 0.08,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              style={{
                background: '#1E293B',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 16,
                padding: '24px 24px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              {/* Number + Icon row */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span
                  style={{
                    fontSize: 12,
                    color: '#334155',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                  }}
                >
                  {step.number}
                </span>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: step.iconBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {step.icon}
                </div>
              </div>

              {/* Content */}
              <div>
                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    color: '#F8FAFC',
                    marginBottom: 8,
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.7 }}>{step.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
