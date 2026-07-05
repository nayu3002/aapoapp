'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'
import Badge from '@/components/ui/Badge'

const industries = [
  {
    label: 'Financial Advisors',
    description: 'Websites, appointment booking, CRM, and client portals.',
    href: '/industries/financial-advisors',
    emoji: '💼',
  },
  {
    label: 'Mutual Fund Distributors',
    description: 'Investor education, SIP enquiry capture, and document portals.',
    href: '/industries/mutual-fund-distributors',
    emoji: '📈',
  },
  {
    label: 'Healthcare',
    description: 'Clinic websites, online booking, and patient reminders.',
    href: '/industries/healthcare',
    emoji: '🏥',
  },
  {
    label: 'Restaurants',
    description: 'Digital menus, reservation systems, and automated follow-up.',
    href: '/industries/restaurants',
    emoji: '🍽️',
  },
  {
    label: 'Agencies',
    description: 'Client portals, automated reporting, and internal dashboards.',
    href: '/industries/agencies',
    emoji: '🏢',
  },
  {
    label: 'Startups',
    description: 'MVP development, launch pages, and growth infrastructure.',
    href: '/industries/startups',
    emoji: '🚀',
  },
  {
    label: 'Chartered Accountants',
    description: 'Appointment booking, document collection, and client management.',
    href: '/industries/chartered-accountants',
    emoji: '📋',
  },
  {
    label: 'Manufacturing',
    description: 'Business websites, inventory dashboards, and order management.',
    href: '/industries/manufacturing',
    emoji: '🏭',
  },
]

export default function IndustriesSection() {
  return (
    <section style={{ padding: '120px 24px' }}>
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>Industries We Serve</Badge>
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
            Technology for businesses like yours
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
            We work with businesses across a wide range of industries. Each page
            explains the specific challenges and solutions relevant to that sector.
          </p>
        </FadeUp>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 12,
            marginTop: 56,
          }}
        >
          {industries.map((industry, i) => (
            <motion.a
              key={i}
              href={industry.href}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -3 }}
              style={{
                background: '#1E293B',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 14,
                padding: '20px 20px 16px',
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                transition: 'border-color 0.2s, background 0.2s',
                cursor: 'none',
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
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 20 }}>{industry.emoji}</span>
                  <h3
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: '#F8FAFC',
                      lineHeight: 1.2,
                    }}
                  >
                    {industry.label}
                  </h3>
                </div>
                <ArrowRight size={14} color="#475569" />
              </div>
              <p style={{ fontSize: 13, color: '#64748B', lineHeight: 1.6 }}>
                {industry.description}
              </p>
            </motion.a>
          ))}
        </div>

        <FadeUp delay={0.3}>
          <div style={{ marginTop: 32, textAlign: 'center' }}>
            <a
              href="/industries"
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
              View all industries
              <ArrowRight size={14} />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
