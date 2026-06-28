'use client'

import { motion } from 'framer-motion'
import Badge from '@/components/ui/Badge'
import FadeUp from '@/components/animations/FadeUp'
import CountUp from '@/components/animations/CountUp'

const stats = [
  {
    value: 40,
    suffix: '+',
    label: 'hours saved per client monthly',
  },
  {
    value: 80,
    suffix: '%',
    label: 'faster reporting workflows',
  },
  {
    value: 3,
    suffix: 'x',
    label: 'faster client onboarding',
  },
  {
    value: 24,
    suffix: '/7',
    label: 'AI systems, zero sick days',
  },
]

export default function Stats() {
  return (
    <section
      style={{
        padding: '140px 24px',
        background: '#1E293B',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>The Numbers</Badge>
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
            The cost of doing it manually
            <br />is higher than you think.
          </h2>
        </FadeUp>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 16,
            marginTop: 56,
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              style={{
                background: '#0F172A',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 16,
                padding: 32,
              }}
            >
              <div
                style={{
                  fontSize: 'clamp(36px, 5vw, 56px)',
                  fontWeight: 600,
                  color: '#7EF0A2',
                  lineHeight: 1,
                }}
              >
                <CountUp to={stat.value} suffix={stat.suffix} duration={1.2} />
              </div>
              <p style={{ fontSize: 15, color: '#CBD5E1', marginTop: 10, lineHeight: 1.5 }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
