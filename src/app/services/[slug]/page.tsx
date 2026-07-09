import { getServiceBySlug, services } from '@/lib/data/services'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowRight, CheckCircle } from 'lucide-react'
import Navigation from '@/components/sections/Navigation'
import Footer from '@/components/sections/Footer'


interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return {}
  return {
    title: service.title,
    description: service.metaDescription,
    alternates: { canonical: `https://aapoapp.com/services/${service.slug}` },
    openGraph: {
      title: `${service.title} — AapoApp`,
      description: service.metaDescription,
      url: `https://aapoapp.com/services/${service.slug}`,
    },
  }
}

const iconMap: Record<string, string> = {
  Globe: '🌐',
  Code: '💻',
  Zap: '⚡',
  TrendingUp: '📈',
}

const tagStyle: React.CSSProperties = {
  border: '1px solid rgba(255,255,255,0.08)',
  fontSize: 13,
  color: '#64748B',
  padding: '5px 14px',
  borderRadius: 100,
  display: 'inline-block',
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const relatedServices = services.filter((s) => service.relatedSlugs.includes(s.slug))

  return (
    <main>
      <Navigation />
      {/* Hero */}
      <section style={{ padding: '160px 5% 80px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <div style={{ maxWidth: 760 }}>
            <span style={{ fontSize: 32, marginBottom: 16, display: 'block' }}>
              {iconMap[service.icon] || '◆'}
            </span>
            <span
              style={{
                display: 'inline-flex',
                border: '1px solid rgba(126,240,162,0.30)',
                background: 'rgba(126,240,162,0.08)',
                color: '#7EF0A2',
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: '0.08em',
                padding: '5px 14px',
                borderRadius: 100,
                textTransform: 'uppercase',
                marginBottom: 20,
              }}
            >
              {service.title}
            </span>
            <h1
              style={{
                fontSize: 'clamp(32px, 5vw, 60px)',
                fontWeight: 600,
                color: '#F8FAFC',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                marginBottom: 24,
              }}
            >
              {service.headline}
            </h1>
            <p style={{ fontSize: 18, color: '#CBD5E1', lineHeight: 1.75, maxWidth: 580, marginBottom: 32 }}>
              {service.subheadline}
            </p>
            <a
              href="https://calendly.com/aapoapp-audit-call/30min"
              target="_blank"
              rel="noopener noreferrer"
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
              Book a Discovery Call
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section style={{ padding: '80px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 36 }}>
            Common challenges this solves
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 14,
            }}
          >
            {service.problems.map((p, i) => (
              <div
                key={i}
                style={{
                  background: '#1E293B',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 14,
                  padding: 32,
                  fontSize: 15,
                  color: '#CBD5E1',
                  lineHeight: 1.6,
                }}
              >
                <span style={{ color: '#475569', marginRight: 10, fontSize: 13 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section style={{ padding: '80px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 36 }}>
            What you get
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 16,
            }}
          >
            {service.benefits.map((b, i) => (
              <div
                key={i}
                style={{
                  background: '#1E293B',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  padding: 36,
                }}
              >
                <h3 style={{ fontSize: 16, fontWeight: 600, color: '#F8FAFC', marginBottom: 10 }}>
                  {b.title}
                </h3>
                <p style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.7 }}>
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section
        style={{
          padding: '80px 5%',
          background: '#1E293B',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="max-w-[1280px] mx-auto">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 48,
              alignItems: 'flex-start',
            }}
          >
            <div>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 16 }}>
                What&rsquo;s included
              </h2>
              <p style={{ fontSize: 15, color: '#94A3B8', lineHeight: 1.7 }}>
                Every {service.title.toLowerCase()} project includes the following deliverables
                as standard. Additional scope is documented in the proposal.
              </p>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {service.deliverables.map((d, i) => (
                <li
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    fontSize: 15,
                    color: '#CBD5E1',
                    lineHeight: 1.6,
                  }}
                >
                  <CheckCircle size={16} color="#7EF0A2" style={{ marginTop: 3, flexShrink: 0 }} />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Offerings / sub-services */}
      <section style={{ padding: '80px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 20 }}>
            Within this service
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {service.offerings.map((o, i) => (
              <span key={i} style={tagStyle}>{o.label}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Niche Pages */}
      {service.nichePages && service.nichePages.length > 0 && (
        <section style={{ padding: '80px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="max-w-[1280px] mx-auto">
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 40 }}>
              Specific Solutions
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 20,
              }}
            >
              {service.nichePages.map((niche, i) => (
                <a
                  key={i}
                  href={niche.url}
                  className="hover:border-white/30 transition-colors"
                  style={{
                    background: '#0F172A',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: 16,
                    padding: '24px 32px',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <h3 style={{ fontSize: 18, fontWeight: 600, color: '#F8FAFC' }}>
                    {niche.title}
                  </h3>
                  <ArrowRight size={18} color="#7EF0A2" />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section style={{ padding: '80px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto" style={{ maxWidth: 720 }}>
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 32 }}>
            Frequently asked questions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {service.faqs.map((faq, i) => (
              <div
                key={i}
                style={{
                  padding: '24px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <h3 style={{ fontSize: 16, fontWeight: 600, color: '#F8FAFC', marginBottom: 10 }}>
                  {faq.question}
                </h3>
                <p style={{ fontSize: 15, color: '#94A3B8', lineHeight: 1.75 }}>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      {relatedServices.length > 0 && (
        <section style={{ padding: '80px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="max-w-[1280px] mx-auto">
            <h2 style={{ fontSize: 22, fontWeight: 600, color: '#F8FAFC', marginBottom: 24 }}>
              Related services
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 14,
              }}
            >
              {relatedServices.map((s) => (
                <a
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  style={{
                    background: '#1E293B',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: 14,
                    padding: 32,
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 600, color: '#F8FAFC', marginBottom: 4 }}>
                      {s.title}
                    </p>
                    <p style={{ fontSize: 13, color: '#64748B' }}>{s.valueProposition}</p>
                  </div>
                  <ArrowRight size={16} color="#475569" style={{ flexShrink: 0, marginLeft: 12 }} />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section style={{ padding: '120px 5%', textAlign: 'center' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.025em', marginBottom: 16 }}>
            Ready to discuss your project?
          </h2>
          <p style={{ fontSize: 16, color: '#94A3B8', lineHeight: 1.75, marginBottom: 32 }}>
            Book a Discovery Call — we&rsquo;ll understand your goals and recommend
            the right solution. No commitment required.
          </p>
          <a
            href="https://calendly.com/aapoapp-audit-call/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gradient"
            style={{
              color: '#0F172A',
              fontWeight: 600,
              padding: '14px 32px',
              borderRadius: 10,
              fontSize: 16,
              border: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              textDecoration: 'none',
            }}
          >
            Book a Discovery Call
            <ArrowRight size={16} />
          </a>
        </div>
      </section>
          <Footer />
    </main>
  )
}
