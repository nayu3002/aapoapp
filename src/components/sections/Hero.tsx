'use client'

import { motion } from 'framer-motion'
import { staggerWord, wordReveal, fadeIn, viewportConfig } from '@/lib/animations'
import CalendlyButton from '@/components/ui/CalendlyButton'
import WorkflowViz from '@/components/animations/WorkflowViz'

const headline = ['Automation', 'that', 'runs', 'your', 'business']

export default function Hero() {
  const scrollToProcess = (e: React.MouseEvent) => {
    e.preventDefault()
    document.querySelector('#process')?.scrollIntoView({ behavior: 'smooth' })
  }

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
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.2 }}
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
                letterSpacing: '0.1em',
                padding: '6px 14px',
                borderRadius: 100,
                textTransform: 'uppercase',
              }}
            >
              For businesses that move fast
            </span>
          </motion.div>

          {/* Headline with staggered words */}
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
            {headline.map((word, i) => (
              <motion.span key={i} variants={wordReveal} style={{ display: 'inline-block' }}>
                {word}
              </motion.span>
            ))}
            {/* "business." on new line with green period */}
            <br style={{ width: '100%', display: 'block' }} />
          </motion.h1>

          {/* Business line */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              fontSize: 'clamp(40px, 6vw, 76px)',
              fontWeight: 600,
              color: '#F8FAFC',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              marginTop: 4,
            }}
          >
            business<span style={{ color: '#7EF0A2' }}>.</span>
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
              maxWidth: 500,
              marginTop: 24,
            }}
          >
            We build AI systems and intelligent workflows that eliminate
            repetitive work, reduce operational costs, and help your
            team focus on what actually matters.
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32 }}
          >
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
                transition: 'opacity 0.2s, transform 0.2s',
              } as React.CSSProperties}
              onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.opacity = '0.9'
                e.currentTarget.style.transform = 'scale(1.02)'
              }}
              onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.opacity = '1'
                e.currentTarget.style.transform = 'scale(1)'
              }}
            >
              Book a free audit
            </CalendlyButton>

            <a
              href="#process"
              onClick={scrollToProcess}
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
              See how it works
            </a>
          </motion.div>

          {/* Trust line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 1.0 }}
            style={{ fontSize: 13, color: '#64748B', marginTop: 20 }}
          >
            <span style={{ color: '#7EF0A2' }}>◆</span> Free · No commitment · 30 minutes
          </motion.p>
        </div>

        {/* RIGHT COLUMN — Workflow Viz */}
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
