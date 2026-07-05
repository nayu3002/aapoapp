'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Clock } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'
import Badge from '@/components/ui/Badge'

/**
 * FeaturedProjects — replaces Proof.tsx
 *
 * Per Ch.9: The portfolio is not a gallery. It is AapoApp's proof system.
 * Per Ch.1 & Ch.9: Never fabricate metrics or testimonials.
 * Projects will be populated in src/lib/data/portfolio.ts as they complete.
 */

const tagStyle: React.CSSProperties = {
  border: '1px solid rgba(255,255,255,0.08)',
  fontSize: 12,
  color: '#64748B',
  padding: '4px 12px',
  borderRadius: 100,
  display: 'inline-block',
}

export default function FeaturedProjects() {
  return (
    <section id="results" style={{ padding: '120px 24px' }}>
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>Selected Work</Badge>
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
            Projects we&rsquo;ve built for real businesses
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p
            style={{
              fontSize: 18,
              color: '#CBD5E1',
              lineHeight: 1.75,
              marginTop: 16,
              maxWidth: 520,
            }}
          >
            Every project comes with a complete case study — the business context,
            the thinking behind our decisions, and the outcome delivered.
          </p>
        </FadeUp>

        {/* Portfolio coming soon state — honest and professional */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            background: '#1E293B',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 20,
            padding: 48,
            marginTop: 48,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 20,
              marginBottom: 24,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: 'rgba(37,99,235,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Clock size={22} color="#2563EB" />
            </div>
            <div>
              <span
                style={{
                  background: 'rgba(37,99,235,0.15)',
                  border: '1px solid rgba(37,99,235,0.30)',
                  color: '#93C5FD',
                  fontSize: 12,
                  fontWeight: 500,
                  padding: '4px 10px',
                  borderRadius: 100,
                  display: 'inline-block',
                  marginBottom: 12,
                }}
              >
                Case Studies Coming Soon
              </span>
              <h3
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: '#F8FAFC',
                  marginBottom: 12,
                }}
              >
                Full project case studies are being prepared
              </h3>
              <p
                style={{
                  fontSize: 15,
                  color: '#CBD5E1',
                  lineHeight: 1.7,
                  maxWidth: 560,
                  marginBottom: 20,
                }}
              >
                We believe in honest documentation of real work. Each case study will
                include the business challenge, our discovery process, the solution
                architecture, and the outcome achieved — with no fabricated metrics.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                {['Websites', 'Custom Software', 'AI Automation', 'Growth Systems'].map((tag) => (
                  <span key={tag} style={tagStyle}>
                    {tag}
                  </span>
                ))}
              </div>
              <p style={{ fontSize: 13, color: '#475569' }}>
                Have a project in mind?{' '}
                <a
                  href="/contact"
                  style={{ color: '#7EF0A2', textDecoration: 'none' }}
                >
                  Let&rsquo;s talk about it.
                </a>
              </p>
            </div>
          </div>
        </motion.div>

        <FadeUp delay={0.3}>
          <div style={{ marginTop: 32, textAlign: 'center' }}>
            <a
              href="/portfolio"
              style={{
                fontSize: 14,
                color: '#64748B',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#CBD5E1')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#64748B')}
            >
              View all work
              <ArrowRight size={14} />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
