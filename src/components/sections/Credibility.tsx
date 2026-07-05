'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Layers, Eye, UserCheck, Wrench } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'
import Badge from '@/components/ui/Badge'

const reasons = [
  {
    icon: <Layers size={22} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Custom-built solutions',
    description:
      'Every project is built around your specific business workflow — not adapted from a template or generic platform.',
  },
  {
    icon: <CheckCircle size={22} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    title: 'Modern, maintained technology',
    description:
      'We use reliable, well-supported technologies chosen for longevity and maintainability — not for their novelty.',
  },
  {
    icon: <Eye size={22} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Transparent process',
    description:
      'You always know what is being built, why, and what comes next. No surprises, no hidden decisions.',
  },
  {
    icon: <UserCheck size={22} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    title: 'Direct founder collaboration',
    description:
      'Nayan works directly with every client throughout the entire project — from discovery through to launch and beyond.',
  },
  {
    icon: <Wrench size={22} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Long-term support',
    description:
      'We don\'t disappear after launch. Ongoing maintenance, improvements, and support are part of how we work.',
  },
]

export default function Credibility() {
  return (
    <section style={{ padding: '120px 24px' }}>
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>Why AapoApp</Badge>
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
            Why businesses choose AapoApp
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
            We are not the right fit for every project. For the ones we take on, we
            are committed to quality, honesty, and long-term outcomes.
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
          {reasons.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -4 }}
              style={{
                background: '#1E293B',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 16,
                padding: 28,
                transition: 'border-color 0.2s ease, background 0.2s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'rgba(255,255,255,0.14)'
                el.style.background = '#263347'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'rgba(255,255,255,0.07)'
                el.style.background = '#1E293B'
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
