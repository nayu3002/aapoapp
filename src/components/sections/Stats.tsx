'use client'

import { motion } from 'framer-motion'
import { Layers, Target, Wrench, Scale, MessageSquare, Handshake } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'
import Badge from '@/components/ui/Badge'

const principles = [
  {
    icon: <Target size={22} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Business outcomes first',
    description:
      'Technology is a means, not an end. Every recommendation starts with the business goal — then we find the appropriate technical solution.',
  },
  {
    icon: <Layers size={22} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    title: 'Engineering-first mindset',
    description:
      'We take software seriously. Clean architecture, documented code, and thoughtful decisions — even on smaller projects.',
  },
  {
    icon: <Wrench size={22} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Automation where it adds value',
    description:
      'Not everything needs to be automated. We identify the repetitive work that genuinely benefits from being systematised — and leave human judgment where it belongs.',
  },
  {
    icon: <Scale size={22} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    title: 'Scalable, maintainable architecture',
    description:
      'We design systems that can grow without requiring a complete rebuild. Long-term maintainability is part of every decision.',
  },
  {
    icon: <MessageSquare size={22} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Transparent communication',
    description:
      'You always know what is being built, where the project stands, and what comes next. No opaque processes, no surprises.',
  },
  {
    icon: <Handshake size={22} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    title: 'Long-term partnership',
    description:
      'Every first project is the beginning of an ongoing relationship. We are invested in the long-term success of the businesses we work with.',
  },
]

export default function WhyAapoApp() {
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
          <Badge>What Makes Us Different</Badge>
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
            The principles behind every project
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
            These are not values on a wall. They are the criteria we use when
            making technical and business decisions on every project.
          </p>
        </FadeUp>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 16,
            marginTop: 56,
          }}
        >
          {principles.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.25, 0.1, 0.25, 1] }}
              style={{
                background: '#0F172A',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 16,
                padding: 28,
                cursor: 'default',
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: item.iconBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}
              >
                {item.icon}
              </div>
              <h3
                style={{
                  fontSize: 17,
                  fontWeight: 600,
                  color: '#F8FAFC',
                  marginBottom: 10,
                  lineHeight: 1.3,
                }}
              >
                {item.title}
              </h3>
              <p style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.7 }}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
