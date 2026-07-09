import { services } from '@/lib/data/services'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import Navigation from '@/components/sections/Navigation'
import Footer from '@/components/sections/Footer'


export const metadata: Metadata = {
  title: 'Services — Websites, Custom Software, AI & Automation',
  description:
    'AapoApp builds websites, custom software, AI automation systems, and growth infrastructure for businesses looking to establish, streamline, and scale.',
  alternates: { canonical: 'https://aapoapp.com/services' },
  openGraph: {
    title: 'Services — AapoApp',
    description: 'Websites, custom software, AI automation, and growth systems for growing businesses.',
    url: 'https://aapoapp.com/services',
  },
}

const iconMap: Record<string, string> = {
  Globe: '🌐',
  Code: '💻',
  Zap: '⚡',
  TrendingUp: '📈',
}

export default function ServicesPage() {
  return (
    <main>
      <Navigation />
      {/* Hero */}
      <section
        style={{
          padding: '160px 5% 80px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="max-w-[1280px] mx-auto">
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              border: '1px solid rgba(126,240,162,0.30)',
              background: 'rgba(126,240,162,0.08)',
              color: '#7EF0A2',
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: '0.08em',
              padding: '6px 14px',
              borderRadius: 100,
              textTransform: 'uppercase',
              marginBottom: 24,
            }}
          >
            What We Build
          </span>
          <h1
            style={{
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 600,
              color: '#F8FAFC',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              maxWidth: 720,
              marginBottom: 24,
            }}
          >
            Technology built around your business goals
          </h1>
          <p
            style={{
              fontSize: 18,
              color: '#CBD5E1',
              lineHeight: 1.75,
              maxWidth: 560,
            }}
          >
            Every service is chosen based on what creates genuine value for your business —
            not what is trending. We recommend the right solution, not the most expensive one.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section style={{ padding: '80px 5% 120px' }}>
        <div
          className="max-w-[1280px] mx-auto"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20,
          }}
        >
          {services.map((service) => (
            <a
              key={service.slug}
              href={`/services/${service.slug}`}
              style={{
                background: '#1E293B',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 20,
                padding: 36,
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 20 }}>
                {iconMap[service.icon] || '◆'}
              </div>
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  color: '#F8FAFC',
                  marginBottom: 12,
                }}
              >
                {service.title}
              </h2>
              <p
                style={{
                  fontSize: 15,
                  color: '#94A3B8',
                  lineHeight: 1.7,
                  marginBottom: 20,
                  flexGrow: 1,
                }}
              >
                {service.valueProposition}
              </p>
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
                {service.outcomes.map((o, i) => (
                  <li
                    key={i}
                    style={{
                      fontSize: 13,
                      color: '#64748B',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                    }}
                  >
                    <span style={{ color: '#7EF0A2', fontSize: 10, marginTop: 2, flexShrink: 0 }}>◆</span>
                    {o}
                  </li>
                ))}
              </ul>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 500,
                  color: '#7EF0A2',
                }}
              >
                Learn More
                <ArrowRight size={14} />
              </div>
            </a>
          ))}
        </div>
      </section>
          <Footer />
    </main>
  )
}
