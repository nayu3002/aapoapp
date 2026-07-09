import { industries } from '@/lib/data/industries'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import Navigation from '@/components/sections/Navigation'
import Footer from '@/components/sections/Footer'


export const metadata: Metadata = {
  title: 'Industries We Serve — Technology Solutions for Businesses',
  description:
    'AapoApp builds websites, custom software, and automation systems for financial advisors, healthcare, real estate, manufacturing, and more.',
  alternates: { canonical: 'https://aapoapp.com/industries' },
  openGraph: {
    title: 'Industries We Serve — AapoApp',
    description: 'Technology solutions tailored for specific business workflows.',
    url: 'https://aapoapp.com/industries',
  },
}

const emojiMap: Record<string, string> = {
  'financial-advisors': '💼',
  'mutual-fund-distributors': '📈',
  'insurance-advisors': '🛡️',
  'chartered-accountants': '📋',
  'healthcare': '🏥',
  'restaurants': '🍽️',
  'agencies': '🏢',
  'startups': '🚀',
  'manufacturing': '🏭',
  'real-estate': '🏗️',
}

export default function IndustriesPage() {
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
            Industries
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
            Technology built for the way you work
          </h1>
          <p
            style={{
              fontSize: 18,
              color: '#CBD5E1',
              lineHeight: 1.75,
              maxWidth: 560,
            }}
          >
            While the underlying technology remains consistent, every industry has unique workflows, compliance requirements, and customer expectations. We build systems that fit your specific context.
          </p>
        </div>
      </section>

      {/* Industries grid */}
      <section style={{ padding: '80px 5% 120px' }}>
        <div
          className="max-w-[1280px] mx-auto"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 20,
          }}
        >
          {industries.map((industry) => (
            <a
              key={industry.slug}
              href={`/industries/${industry.slug}`}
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
                {emojiMap[industry.slug] || '🏢'}
              </div>
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  color: '#F8FAFC',
                  marginBottom: 12,
                }}
              >
                {industry.title}
              </h2>
              <p
                style={{
                  fontSize: 15,
                  color: '#94A3B8',
                  lineHeight: 1.7,
                  marginBottom: 24,
                  flexGrow: 1,
                }}
              >
                {industry.overview.substring(0, 120)}...
              </p>
              
              <div style={{ marginBottom: 24 }}>
                <p style={{ fontSize: 13, color: '#475569', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>
                  Common Solutions
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {industry.challenges.slice(0, 3).map((c, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: 12,
                        color: '#64748B',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        padding: '4px 12px',
                        borderRadius: 100,
                      }}
                    >
                      {c.serviceSlug.replace('-', ' ')}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 14,
                  fontWeight: 500,
                  color: '#7EF0A2',
                }}
              >
                View Industry Solutions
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
