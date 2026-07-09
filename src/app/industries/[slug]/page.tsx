import { getIndustryBySlug, industries } from '@/lib/data/industries'
import { services } from '@/lib/data/services'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowRight, CheckCircle } from 'lucide-react'
import Navigation from '@/components/sections/Navigation'
import Footer from '@/components/sections/Footer'


interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const industry = getIndustryBySlug(slug)
  if (!industry) return {}
  return {
    title: industry.title,
    description: industry.metaDescription,
    alternates: { canonical: `https://aapoapp.com/industries/${industry.slug}` },
    openGraph: {
      title: `${industry.title} — AapoApp`,
      description: industry.metaDescription,
      url: `https://aapoapp.com/industries/${industry.slug}`,
    },
  }
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params
  const industry = getIndustryBySlug(slug)
  if (!industry) notFound()

  // Find relevant services for this industry based on relevantServiceSlugs
  const relevantServices = services.filter((s) => industry.relevantServiceSlugs.includes(s.slug))

  return (
    <main>
      <Navigation />
      {/* Hero */}
      <section style={{ padding: '160px 5% 80px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <div style={{ maxWidth: 760 }}>
            <span
              style={{
                display: 'inline-flex',
                border: '1px solid rgba(37,99,235,0.30)',
                background: 'rgba(37,99,235,0.15)',
                color: '#93C5FD',
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: '0.08em',
                padding: '5px 14px',
                borderRadius: 100,
                textTransform: 'uppercase',
                marginBottom: 20,
              }}
            >
              {industry.title}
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
              {industry.headline}
            </h1>
            <p style={{ fontSize: 18, color: '#CBD5E1', lineHeight: 1.75, maxWidth: 580, marginBottom: 32 }}>
              {industry.subheadline}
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

      {/* Overview */}
      <section style={{ padding: '80px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <div style={{ maxWidth: 720 }}>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 20 }}>
              The business context
            </h2>
            <p style={{ fontSize: 18, color: '#94A3B8', lineHeight: 1.8 }}>
              {industry.overview}
            </p>
          </div>
        </div>
      </section>

      {/* Challenges & Solutions */}
      <section
        style={{
          padding: '80px 5%',
          background: '#1E293B',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="max-w-[1280px] mx-auto">
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 40 }}>
            Common challenges &amp; how we solve them
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 20,
            }}
          >
            {industry.challenges.map((c, i) => (
              <div
                key={i}
                style={{
                  background: '#0F172A',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  padding: 36,
                }}
              >
                <div style={{ marginBottom: 20 }}>
                  <p style={{ fontSize: 12, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                    Challenge
                  </p>
                  <p style={{ fontSize: 15, color: '#F8FAFC', lineHeight: 1.6 }}>
                    {c.problem}
                  </p>
                </div>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 20 }}>
                  <p style={{ fontSize: 12, color: '#7EF0A2', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                    Solution
                  </p>
                  <p style={{ fontSize: 15, color: '#CBD5E1', lineHeight: 1.6 }}>
                    {c.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Map */}
      <section style={{ padding: '80px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 16 }}>
            The ideal workflow
          </h2>
          <p style={{ fontSize: 16, color: '#94A3B8', lineHeight: 1.7, marginBottom: 40, maxWidth: 600 }}>
            Technology should support the way you work, not dictate it. Here is an example of a typical workflow we build for {industry.title.toLowerCase()}.
          </p>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 0,
            }}
          >
            {industry.workflow.map((w, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 20,
                  padding: '24px 0',
                  borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'rgba(37,99,235,0.15)',
                    color: '#93C5FD',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 600,
                    fontSize: 14,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: '#F8FAFC', marginBottom: 6 }}>
                    {w.step}
                  </h3>
                  <p style={{ fontSize: 15, color: '#94A3B8', lineHeight: 1.6 }}>
                    {w.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant Services */}
      <section style={{ padding: '80px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 40 }}>
            Services for {industry.title}
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 20,
            }}
          >
            {relevantServices.map((s) => (
              <a
                key={s.slug}
                href={`/services/${s.slug}`}
                style={{
                  background: '#1E293B',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  padding: '28px 5%',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <h3 style={{ fontSize: 18, fontWeight: 600, color: '#F8FAFC', marginBottom: 12 }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.6, flexGrow: 1, marginBottom: 20 }}>
                  {s.valueProposition}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500, color: '#7EF0A2' }}>
                  Explore service <ArrowRight size={14} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Niche Pages */}
      {industry.nichePages && industry.nichePages.length > 0 && (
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
              {industry.nichePages.map((niche, i) => (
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
      {industry.faqs.length > 0 && (
        <section style={{ padding: '80px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="max-w-[1280px] mx-auto" style={{ maxWidth: 720 }}>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 32 }}>
              Frequently asked questions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {industry.faqs.map((faq, i) => (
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
      )}

      {/* Final CTA */}
      <section style={{ padding: '120px 5%', textAlign: 'center' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.025em', marginBottom: 16 }}>
            Ready to improve your operations?
          </h2>
          <p style={{ fontSize: 16, color: '#94A3B8', lineHeight: 1.75, marginBottom: 32 }}>
            Book a Discovery Call — we&rsquo;ll understand your workflow and recommend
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
