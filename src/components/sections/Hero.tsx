'use client'

import { motion } from 'framer-motion'
import { staggerWord, wordReveal } from '@/lib/animations'
import CalendlyButton from '@/components/ui/CalendlyButton'
import WorkflowViz from '@/components/animations/WorkflowViz'

const headlineA = ['AI', 'Automation', 'Systems']

export default function Hero() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        paddingTop: 130,
        paddingBottom: 80,
      }}
    >
      <div
        className="max-w-[1280px] mx-auto w-full"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 64,
          alignItems: 'center',
        }}
      >
        {/* LEFT COLUMN */}
        <div style={{ maxWidth: 600 }}>
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          >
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
              }}
            >
              AI Automation for Growing Businesses
            </span>
          </motion.div>

          {/* Headline — line 1 (word-by-word animation) */}
          <motion.h1
            variants={staggerWord}
            initial="initial"
            animate="animate"
            style={{
              fontSize: 'clamp(40px, 6vw, 76px)',
              fontWeight: 600,
              color: '#F8FAFC',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              marginTop: 24,
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0 0.25em',
            }}
          >
            {headlineA.map((word, i) => (
              <motion.span key={i} variants={wordReveal} style={{ display: 'inline-block' }}>
                {word}
              </motion.span>
            ))}
          </motion.h1>

          {/* Headline — line 2 with accent */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              fontSize: 'clamp(40px, 6vw, 76px)',
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              marginTop: 4,
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0 0.25em',
            }}
          >
            <span style={{ color: '#F8FAFC' }}>That Remove</span>{' '}
            <span style={{ color: '#7EF0A2' }}>Repetitive Work.</span>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              fontSize: 18,
              color: '#CBD5E1',
              lineHeight: 1.75,
              maxWidth: 520,
              marginTop: 28,
            }}
          >
            AapoApp builds practical AI automation systems that connect your tools, reduce manual tasks, improve follow-up, and help your business run more efficiently.
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 36 }}
          >
            {/* Primary CTA */}
            <CalendlyButton
              className="btn-gradient cursor-none"
              style={{
                color: '#0F172A',
                fontWeight: 600,
                padding: '14px 28px',
                borderRadius: 10,
                fontSize: 16,
                border: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                transition: 'opacity 0.2s, transform 0.15s',
              } as React.CSSProperties}
              onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
                const el = e.currentTarget as HTMLElement
                el.style.opacity = '0.9'
                el.style.transform = 'scale(1.02)'
              }}
              onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
                const el = e.currentTarget as HTMLElement
                el.style.opacity = '1'
                el.style.transform = 'scale(1)'
              }}
            >
              Book an Automation Audit
            </CalendlyButton>

            {/* Secondary CTA — scrolls to What We Automate */}
            <a
              href="#what-we-automate"
              style={{
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#CBD5E1',
                padding: '14px 28px',
                borderRadius: 10,
                fontSize: 16,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                transition: 'border-color 0.2s, color 0.2s',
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
              See What We Automate
            </a>
          </motion.div>

          {/* Credibility line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 1.0 }}
            style={{ fontSize: 13, color: '#64748B', marginTop: 20 }}
          >
            <span style={{ color: '#7EF0A2' }}>◆</span>{' '}
            Named after the Marathi word आपोआप — meaning &ldquo;automatically.&rdquo;
          </motion.p>
        </div>

        {/* RIGHT COLUMN — Engineering workflow visual */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ height: 380, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <WorkflowViz />
        </motion.div>
      </div>
    </section>
  )
}
