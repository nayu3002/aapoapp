'use client'

import { Clock, MessageCircle, UserPlus, TrendingDown } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import FadeUp from '@/components/animations/FadeUp'
import { motion } from 'framer-motion'

const problems = [
  {
    icon: <Clock size={22} color="#64748B" />,
    title: 'Reporting eats your best days',
    body: 'Hours compiling data from multiple tools into reports that took longer to build than anyone had time to read.',
  },
  {
    icon: <MessageCircle size={22} color="#64748B" />,
    title: 'Approvals lost in WhatsApp threads',
    body: 'Feedback arrives scattered across threads. Versions multiply. Things move forward before they\'re ready.',
  },
  {
    icon: <UserPlus size={22} color="#64748B" />,
    title: 'New client setup takes two weeks',
    body: 'Every onboarding is different. Manual steps, email chains, inconsistent experience.',
  },
  {
    icon: <TrendingDown size={22} color="#64748B" />,
    title: 'Leads going cold in the CRM',
    body: 'Inbound from LinkedIn, forms, and referrals sits untouched. Nobody owns the follow-up.',
  },
]

export default function Problems() {
  return (
    <section id="pain" style={{ padding: '140px 24px' }}>
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>The Problem</Badge>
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
            Your team is too good
            <br />to be doing this manually.
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p style={{ fontSize: 18, color: '#CBD5E1', lineHeight: 1.75, marginTop: 16, maxWidth: 500 }}>
            But every week, hours disappear into work that software should be handling.
          </p>
        </FadeUp>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 16,
            marginTop: 56,
          }}
        >
          {problems.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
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
              <div style={{ marginBottom: 16 }}>{p.icon}</div>
              <h3 style={{ fontSize: 20, fontWeight: 600, color: '#F8FAFC', marginBottom: 10 }}>
                {p.title}
              </h3>
              <p style={{ fontSize: 15, color: '#CBD5E1', lineHeight: 1.7 }}>{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
