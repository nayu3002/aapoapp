'use client'

import { UserCheck, ExternalLink } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'

export default function FounderCard() {
  return (
    <section style={{ padding: '80px 5%' }}>
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(37,99,235,0.07) 0%, rgba(126,240,162,0.04) 100%)',
              border: '1px solid rgba(126,240,162,0.18)',
              borderRadius: 20,
              padding: '48px 48px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 40,
              alignItems: 'center',
            }}
          >
            {/* Left — icon + label */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: 'rgba(126,240,162,0.12)',
                  border: '1px solid rgba(126,240,162,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}
              >
                <UserCheck size={24} color="#7EF0A2" />
              </div>

              <span
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  color: '#7EF0A2',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}
              >
                Founder-Led
              </span>

              <h2
                style={{
                  fontSize: 'clamp(22px, 3vw, 32px)',
                  fontWeight: 600,
                  color: '#F8FAFC',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                  maxWidth: 380,
                }}
              >
                Founder-Led, Engineering-First Delivery
              </h2>
            </div>

            {/* Right — description + link */}
            <div>
              <p
                style={{
                  fontSize: 16,
                  color: '#CBD5E1',
                  lineHeight: 1.8,
                  marginBottom: 24,
                  maxWidth: 520,
                }}
              >
                You work directly with Nayan, the engineer designing and building your system. No account manager handoffs, no vague outsourcing layer, and no black-box setup. Every workflow is documented, tested, and built around the way your business actually operates.
              </p>

              <a
                href="https://www.linkedin.com/in/nayanvaid/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 14,
                  fontWeight: 500,
                  color: '#7EF0A2',
                  textDecoration: 'none',
                  transition: 'opacity 0.2s',
                  cursor: 'none',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.75' }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
              >
                Nayan Vaid — LinkedIn
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
