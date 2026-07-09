'use client'

import { ArrowRight } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'
import Badge from '@/components/ui/Badge'

const items = [
  'Cold email infrastructure',
  'CRM pipeline setup',
  'Lead capture forms',
  'Reply tracking and classification',
  'Automated follow-up sequences',
  'Appointment booking workflows',
  'Pipeline dashboards',
  'Weekly reporting',
]

export default function GrowthSystemsSpotlight() {
  return (
    <section
      style={{
        padding: '120px 5%',
        background: '#1E293B',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="max-w-[1280px] mx-auto">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 64,
            alignItems: 'center',
          }}
        >
          {/* Left — copy */}
          <div>
            <FadeUp>
              <Badge>Growth Systems</Badge>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h2
                style={{
                  fontSize: 'clamp(28px, 4vw, 46px)',
                  fontWeight: 600,
                  color: '#F8FAFC',
                  letterSpacing: '-0.025em',
                  lineHeight: 1.15,
                  marginTop: 20,
                  maxWidth: 520,
                }}
              >
                When the Goal Is More Leads, We Build Growth Systems
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p
                style={{
                  fontSize: 17,
                  color: '#CBD5E1',
                  lineHeight: 1.75,
                  marginTop: 20,
                  maxWidth: 480,
                }}
              >
                Growth systems are automation-backed sales infrastructure. They help businesses run outbound, capture enquiries, organise leads, follow up consistently, and understand what is happening in the pipeline.
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a
                  href="/services/cold-email-growth-system"
                  style={{
                    background: 'linear-gradient(135deg, #2563EB, #7EF0A2)',
                    color: '#0F172A',
                    fontWeight: 600,
                    padding: '13px 5%',
                    borderRadius: 10,
                    fontSize: 15,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    cursor: 'none',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9' }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
                >
                  Cold Email Growth System
                  <ArrowRight size={15} />
                </a>
                <a
                  href="/services/growth-systems"
                  style={{
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: '#CBD5E1',
                    padding: '13px 5%',
                    borderRadius: 10,
                    fontSize: 15,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    transition: 'border-color 0.2s, color 0.2s',
                    cursor: 'none',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.30)'
                    e.currentTarget.style.color = '#F8FAFC'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
                    e.currentTarget.style.color = '#CBD5E1'
                  }}
                >
                  Explore Growth Systems
                  <ArrowRight size={14} />
                </a>
              </div>
            </FadeUp>
          </div>

          {/* Right — feature list */}
          <FadeUp delay={0.15}>
            <div
              style={{
                background: '#0F172A',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 20,
                padding: '36px 32px',
              }}
            >
              <p
                style={{
                  fontSize: 12,
                  color: '#475569',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: 20,
                }}
              >
                What&rsquo;s included
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {items.map((item, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                      fontSize: 15,
                      color: '#CBD5E1',
                    }}
                  >
                    <span
                      style={{
                        color: '#7EF0A2',
                        fontSize: 10,
                        marginTop: 4,
                        flexShrink: 0,
                      }}
                    >
                      ◆
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div
                style={{
                  marginTop: 28,
                  paddingTop: 20,
                  borderTop: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.65 }}>
                  Especially relevant for B2B businesses, agencies, and founder-led teams starting outbound for the first time.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
