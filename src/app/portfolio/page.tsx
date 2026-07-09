import { getFeaturedProjects, portfolioProjects } from '@/lib/data/portfolio'
import type { Metadata } from 'next'
import { ArrowRight, Clock } from 'lucide-react'
import Navigation from '@/components/sections/Navigation'
import Footer from '@/components/sections/Footer'


export const metadata: Metadata = {
  title: 'Selected Work & Case Studies — AapoApp',
  description:
    'Real projects built for real businesses. Read our case studies on websites, custom software, and automation systems.',
  alternates: { canonical: 'https://aapoapp.com/portfolio' },
  openGraph: {
    title: 'Selected Work & Case Studies — AapoApp',
    description: 'Real projects built for real businesses.',
    url: 'https://aapoapp.com/portfolio',
  },
}

export default function PortfolioPage() {
  const projects = getFeaturedProjects()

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
            Portfolio & Case Studies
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
            Real work for real businesses
          </h1>
          <p
            style={{
              fontSize: 18,
              color: '#CBD5E1',
              lineHeight: 1.75,
              maxWidth: 560,
            }}
          >
            We don&rsquo;t publish fabricated metrics or vanity galleries. Every project here includes the business context, the technical decisions, and the qualitative outcomes achieved.
          </p>
        </div>
      </section>

      {/* Projects Grid or Coming Soon State */}
      <section style={{ padding: '80px 5% 120px' }}>
        <div className="max-w-[1280px] mx-auto">
          {projects.length === 0 ? (
            <div
              style={{
                background: '#1E293B',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 20,
                padding: '64px 48px',
                textAlign: 'center',
                maxWidth: 640,
                margin: '0 auto',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: 'rgba(37,99,235,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                }}
              >
                <Clock size={28} color="#2563EB" />
              </div>
              <h2
                style={{
                  fontSize: 24,
                  fontWeight: 600,
                  color: '#F8FAFC',
                  marginBottom: 16,
                }}
              >
                Case studies are being prepared
              </h2>
              <p
                style={{
                  fontSize: 16,
                  color: '#CBD5E1',
                  lineHeight: 1.7,
                  marginBottom: 32,
                }}
              >
                We are currently documenting recent client work. Our case studies are detailed and focus on business context rather than just final screenshots. They will be published here shortly.
              </p>
              <a
                href="/contact"
                className="btn-gradient"
                style={{
                  color: '#0F172A',
                  fontWeight: 600,
                  padding: '14px 28px',
                  borderRadius: 10,
                  fontSize: 16,
                  border: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  textDecoration: 'none',
                }}
              >
                Discuss a project
                <ArrowRight size={16} />
              </a>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                gap: 32,
              }}
            >
              {projects.map((project) => (
                <a
                  key={project.slug}
                  href={`/portfolio/${project.slug}`}
                  style={{
                    display: 'block',
                    textDecoration: 'none',
                  }}
                >
                  <div
                    style={{
                      aspectRatio: '16/9',
                      background: '#1E293B',
                      borderRadius: 16,
                      border: '1px solid rgba(255,255,255,0.08)',
                      marginBottom: 20,
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    {/* Placeholder for cover image */}
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', fontSize: 14 }}>
                      {project.title} Preview
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <span style={{ fontSize: 13, color: '#7EF0A2', fontWeight: 500 }}>
                      {project.industry}
                    </span>
                    <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#475569' }} />
                    <span style={{ fontSize: 13, color: '#94A3B8' }}>
                      {project.serviceCategory}
                    </span>
                  </div>
                  <h2 style={{ fontSize: 22, fontWeight: 600, color: '#F8FAFC', marginBottom: 10 }}>
                    {project.title}
                  </h2>
                  <p style={{ fontSize: 15, color: '#CBD5E1', lineHeight: 1.6 }}>
                    {project.shortOutcome}
                  </p>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
          <Footer />
    </main>
  )
}
