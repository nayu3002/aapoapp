import type { Metadata } from 'next'
import { ArrowRight, CheckCircle } from 'lucide-react'
import Navigation from '@/components/sections/Navigation'
import Footer from '@/components/sections/Footer'


export const metadata: Metadata = {
  title: 'About AapoApp — Digital Transformation Company',
  description:
    'AapoApp is an engineering-first digital transformation company founded by Nayan Vaid. We build practical software, websites, and automation systems for businesses.',
  alternates: { canonical: 'https://aapoapp.com/about' },
  openGraph: {
    title: 'About AapoApp',
    description: 'Practical technology for growing businesses.',
    url: 'https://aapoapp.com/about',
  },
}

export default function AboutPage() {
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
            About Us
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
            Engineering practical solutions for business
          </h1>
          <p
            style={{
              fontSize: 18,
              color: '#CBD5E1',
              lineHeight: 1.75,
              maxWidth: 560,
            }}
          >
            AapoApp is a technology company focused on business outcomes. We don&rsquo;t chase trends; we build systems that solve real operational problems.
          </p>
        </div>
      </section>

      {/* The Story & Name */}
      <section style={{ padding: '80px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 64,
            }}
          >
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 600, color: '#F8FAFC', marginBottom: 20 }}>
                The meaning of AapoApp
              </h2>
              <div
                style={{
                  background: '#1E293B',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  padding: 32,
                  marginBottom: 24,
                }}
              >
                <p style={{ fontSize: 32, fontWeight: 600, color: '#7EF0A2', marginBottom: 8 }}>
                  आपोआप
                </p>
                <p style={{ fontSize: 16, color: '#94A3B8', fontStyle: 'italic' }}>
                  / aa-po-aap /
                </p>
                <p style={{ fontSize: 16, color: '#CBD5E1', lineHeight: 1.7, marginTop: 16 }}>
                  A Marathi word meaning &ldquo;automatically&rdquo; or &ldquo;by itself.&rdquo;
                </p>
              </div>
              <p style={{ fontSize: 16, color: '#94A3B8', lineHeight: 1.75 }}>
                The name reflects our core philosophy: good technology should work quietly in the background. It should handle the routine, the repetitive, and the complex — allowing people to focus on the work that actually requires human judgement.
              </p>
            </div>
            
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 600, color: '#F8FAFC', marginBottom: 20 }}>
                Founder
              </h2>
              <div
                style={{
                  background: '#1E293B',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  padding: 32,
                }}
              >
                <h3 style={{ fontSize: 20, fontWeight: 600, color: '#F8FAFC', marginBottom: 4 }}>
                  Nayan Vaid
                </h3>
                <p style={{ fontSize: 14, color: '#7EF0A2', marginBottom: 20 }}>
                  Founder & Principal Engineer
                </p>
                <p style={{ fontSize: 15, color: '#CBD5E1', lineHeight: 1.7, marginBottom: 16 }}>
                  Nayan is a software engineer who bridges the gap between technical architecture and business operations.
                </p>
                <p style={{ fontSize: 15, color: '#CBD5E1', lineHeight: 1.7, marginBottom: 24 }}>
                  With experience building complex systems, he founded AapoApp to bring enterprise-grade engineering practices to growing businesses that need reliable, scalable technology without the bloat of traditional agencies.
                </p>
                <a
                  href="https://www.linkedin.com/in/nayanvaid/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 14,
                    color: '#60A5FA',
                    textDecoration: 'none',
                  }}
                >
                  Connect on LinkedIn <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Operate */}
      <section style={{ padding: '80px 5%', background: '#0F172A' }}>
        <div className="max-w-[1280px] mx-auto">
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 40, textAlign: 'center' }}>
            How we operate
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 20,
            }}
          >
            {[
              { title: 'No layers of management', desc: 'You work directly with the engineer building your system. No account managers playing telephone with your requirements.' },
              { title: 'Transparent pricing', desc: 'Scope and costs are agreed before work starts. We don\'t do vague estimates that double halfway through the project.' },
              { title: 'Ownership', desc: 'You own your code, your data, and your accounts. We don\'t hold businesses hostage to proprietary platforms.' },
              { title: 'Honesty over sales', desc: 'If a spreadsheet solves your problem better than custom software, we will tell you to use a spreadsheet.' }
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  background: '#1E293B',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  padding: 32,
                }}
              >
                <CheckCircle size={24} color="#7EF0A2" style={{ marginBottom: 16 }} />
                <h3 style={{ fontSize: 18, fontWeight: 600, color: '#F8FAFC', marginBottom: 12 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 15, color: '#94A3B8', lineHeight: 1.7 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
          <Footer />
    </main>
  )
}
