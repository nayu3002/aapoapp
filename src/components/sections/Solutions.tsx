'use client'

import { motion } from 'framer-motion'
import { Globe, Code, Zap, TrendingUp, ArrowRight } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'
import Badge from '@/components/ui/Badge'

const services = [
  {
    icon: <Globe size={24} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    accentColor: '#2563EB',
    label: 'Websites',
    description:
      'We build websites that help businesses earn trust and generate enquiries.',
    outcomes: [
      'Professional online presence',
      'Higher trust from potential clients',
      'More qualified enquiries',
    ],
    href: '/services/websites',
  },
  {
    icon: <Code size={24} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    accentColor: '#7EF0A2',
    label: 'Custom Software',
    description:
      'We replace spreadsheets and manual processes with software built around your workflow.',
    outcomes: [
      'Centralised business operations',
      'Reduced manual work',
      'Better visibility across the business',
    ],
    href: '/services/custom-software',
  },
  {
    icon: <Zap size={24} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    accentColor: '#2563EB',
    label: 'AI & Automation',
    description:
      'We remove repetitive work so your team can focus on customers.',
    outcomes: [
      'Time saved on manual tasks',
      'Fewer errors in routine processes',
      'Faster response times for customers',
    ],
    href: '/services/ai-automation',
  },
  {
    icon: <TrendingUp size={24} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    accentColor: '#7EF0A2',
    label: 'Growth Systems',
    description:
      'We set up the infrastructure to capture, organise, and follow up with leads.',
    outcomes: [
      'More qualified enquiries captured',
      'No leads falling through the gaps',
      'Automated follow-up that runs without manual effort',
    ],
    href: '/services/growth-systems',
  },
]

export default function Solutions() {
  return (
    <section id="services" style={{ padding: '120px 24px' }}>
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>What We Build</Badge>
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
            Four ways we help businesses grow
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p
            style={{
              fontSize: 18,
              color: '#CBD5E1',
              lineHeight: 1.75,
              marginTop: 16,
              maxWidth: 540,
            }}
          >
            Technology is a means, not an end. Every service is chosen based on
            what creates genuine value for your business.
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
          {services.map((service, i) => (
            <motion.a
              key={i}
              href={service.href}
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
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
                transition: 'border-color 0.2s ease, background 0.2s ease',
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
              {/* Icon */}
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: service.iconBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                  flexShrink: 0,
                }}
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: '#F8FAFC',
                  marginBottom: 12,
                  lineHeight: 1.2,
                }}
              >
                {service.label}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontSize: 15,
                  color: '#94A3B8',
                  lineHeight: 1.7,
                  marginBottom: 20,
                  flexGrow: 1,
                }}
              >
                {service.description}
              </p>

              {/* Outcomes */}
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 24px 0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                {service.outcomes.map((outcome, j) => (
                  <li
                    key={j}
                    style={{
                      fontSize: 13,
                      color: '#64748B',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        color: service.accentColor,
                        marginTop: 2,
                        flexShrink: 0,
                        fontSize: 10,
                      }}
                    >
                      ◆
                    </span>
                    {outcome}
                  </li>
                ))}
              </ul>

              {/* Learn More */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 500,
                  color: service.accentColor,
                }}
              >
                Learn More
                <ArrowRight size={14} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
