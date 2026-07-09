import type { Metadata } from 'next'
import { ArrowRight, BookOpen } from 'lucide-react'
import Navigation from '@/components/sections/Navigation'
import Footer from '@/components/sections/Footer'


export const metadata: Metadata = {
  title: 'Blog — AapoApp',
  description: 'Thoughts on business technology, automation, and engineering.',
  alternates: { canonical: 'https://aapoapp.com/blog' },
}

export default function BlogPage() {
  return (
    <main>
      <Navigation />
      <section
        style={{
          padding: '160px 5% 120px',
        }}
      >
        <div className="max-w-[1280px] mx-auto text-center">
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
            Blog & Insights
          </span>
          <h1
            style={{
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 600,
              color: '#F8FAFC',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              marginBottom: 24,
            }}
          >
            Writing on technology and business
          </h1>
          <p
            style={{
              fontSize: 18,
              color: '#CBD5E1',
              lineHeight: 1.75,
              maxWidth: 560,
              margin: '0 auto 64px',
            }}
          >
            Practical insights on how to use technology to improve business operations — without the jargon.
          </p>

          <div
            style={{
              background: '#1E293B',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 20,
              padding: '64px 48px',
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
              <BookOpen size={28} color="#2563EB" />
            </div>
            <h2
              style={{
                fontSize: 24,
                fontWeight: 600,
                color: '#F8FAFC',
                marginBottom: 16,
              }}
            >
              Articles coming soon
            </h2>
            <p
              style={{
                fontSize: 16,
                color: '#CBD5E1',
                lineHeight: 1.7,
                marginBottom: 32,
              }}
            >
              We are currently preparing our first series of articles covering automation workflows, choosing the right CRM, and when a business actually needs custom software.
            </p>
            <a
              href="/"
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
              Return Home
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
          <Footer />
    </main>
  )
}
