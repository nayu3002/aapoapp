'use client'

import { motion } from 'framer-motion'
import { Globe, Code, Zap, TrendingUp, ArrowRight } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'
import Badge from '@/components/ui/Badge'

// ─── Featured: AI & Automation (PRIMARY) ───────────────────────────────────
const featuredService = {
  icon: <Zap size={26} color="#7EF0A2" />,
  iconBg: 'rgba(126,240,162,0.12)',
  label: 'AI & Automation',
  tagline: 'Primary service',
  description:
    'We build practical automations that connect your tools, reduce manual tasks, and keep important workflows running reliably in the background.',
  bullets: [
    'n8n and Make automation',
    'AI agents and CRM workflows',
    'Email and WhatsApp automation',
    'Lead enrichment and document processing',
    'Reporting automation and custom API integrations',
  ],
  href: '/services/ai-automation',
  cta: 'Explore AI Automation',
}

// ─── Supporting services (SECONDARY, SUPPORTING, ADVANCED) ─────────────────
const supportingServices = [
  {
    icon: <TrendingUp size={22} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    accentColor: '#2563EB',
    label: 'Growth Systems',
    description:
      'Build the infrastructure to capture, organise, and follow up with leads — especially for outbound and cold email.',
    bullets: [
      'Cold email infrastructure',
      'CRM setup and lead routing',
      'Follow-up and reply automation',
    ],
    href: '/services/growth-systems',
    cta: 'Explore Growth Systems',
  },
  {
    icon: <Globe size={22} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    accentColor: '#7EF0A2',
    label: 'Websites & Landing Pages',
    description:
      'Give prospects a clear, credible place to understand and contact your business.',
    bullets: [
      'Business websites and landing pages',
      'Contact forms and SEO foundations',
      'Analytics and CMS setup',
    ],
    href: '/services/websites',
    cta: 'Explore Websites',
  },
  {
    icon: <Code size={22} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    accentColor: '#2563EB',
    label: 'Custom Software',
    description:
      'Build internal tools when spreadsheets and off-the-shelf systems stop working.',
    bullets: [
      'Dashboards and admin panels',
      'Client portals and internal tools',
      'Workflow tools and SaaS MVPs',
    ],
    href: '/services/custom-software',
    cta: 'Explore Custom Software',
  },
]

export default function Solutions() {
  return (
    <section id="services" style={{ padding: '120px 5%' }}>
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
            Automation first. The rest follows naturally.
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
            Technology is a means, not an end. We start where the most value is — automation — and build the surrounding systems as your business grows.
          </p>
        </FadeUp>

        {/* ── Featured AI Automation card ── */}
        <motion.a
          href={featuredService.href}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 40,
            background: 'linear-gradient(135deg, rgba(126,240,162,0.06) 0%, rgba(37,99,235,0.06) 100%)',
            border: '1px solid rgba(126,240,162,0.22)',
            borderRadius: 20,
            padding: '40px 44px',
            textDecoration: 'none',
            marginTop: 52,
            transition: 'border-color 0.2s ease, background 0.2s ease',
            cursor: 'none',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement
            el.style.borderColor = 'rgba(126,240,162,0.38)'
            el.style.background = 'linear-gradient(135deg, rgba(126,240,162,0.09) 0%, rgba(37,99,235,0.08) 100%)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement
            el.style.borderColor = 'rgba(126,240,162,0.22)'
            el.style.background = 'linear-gradient(135deg, rgba(126,240,162,0.06) 0%, rgba(37,99,235,0.06) 100%)'
          }}
        >
          {/* Left — title + description */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: featuredService.iconBg,
                  border: '1px solid rgba(126,240,162,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {featuredService.icon}
              </div>
              <div>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    color: '#7EF0A2',
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: 2,
                  }}
                >
                  {featuredService.tagline}
                </span>
                <h3
                  style={{
                    fontSize: 24,
                    fontWeight: 600,
                    color: '#F8FAFC',
                    lineHeight: 1.2,
                  }}
                >
                  {featuredService.label}
                </h3>
              </div>
            </div>

            <p
              style={{
                fontSize: 16,
                color: '#CBD5E1',
                lineHeight: 1.75,
                marginBottom: 28,
                maxWidth: 440,
              }}
            >
              {featuredService.description}
            </p>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 14,
                fontWeight: 600,
                color: '#7EF0A2',
              }}
            >
              {featuredService.cta}
              <ArrowRight size={14} />
            </div>
          </div>

          {/* Right — bullets */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p
              style={{
                fontSize: 11,
                color: '#475569',
                fontWeight: 500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}
            >
              Includes
            </p>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {featuredService.bullets.map((b, i) => (
                <li
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    fontSize: 14,
                    color: '#94A3B8',
                    lineHeight: 1.5,
                  }}
                >
                  <span style={{ color: '#7EF0A2', fontSize: 9, marginTop: 4, flexShrink: 0 }}>◆</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </motion.a>

        {/* ── Supporting 3-card grid ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 16,
            marginTop: 16,
          }}
        >
          {supportingServices.map((service, i) => (
            <motion.a
              key={i}
              href={service.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: 0.05 + i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -4 }}
              style={{
                background: '#1E293B',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 16,
                padding: 36,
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
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: service.iconBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 18,
                  flexShrink: 0,
                }}
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: '#F8FAFC',
                  marginBottom: 10,
                  lineHeight: 1.2,
                }}
              >
                {service.label}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontSize: 14,
                  color: '#94A3B8',
                  lineHeight: 1.7,
                  marginBottom: 18,
                  flexGrow: 1,
                }}
              >
                {service.description}
              </p>

              {/* Bullets */}
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 20px 0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 7,
                }}
              >
                {service.bullets.map((b, j) => (
                  <li
                    key={j}
                    style={{
                      fontSize: 12,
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
                        fontSize: 9,
                      }}
                    >
                      ◆
                    </span>
                    {b}
                  </li>
                ))}
              </ul>

              {/* CTA */}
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
                {service.cta}
                <ArrowRight size={13} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
