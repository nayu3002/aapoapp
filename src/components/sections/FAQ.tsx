'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'
import Badge from '@/components/ui/Badge'

const faqs = [
  {
    question: 'How do projects typically begin?',
    answer:
      'Every project starts with a Discovery Call — a 30-minute conversation where we understand your business, your goals, and what you are trying to solve. There is no cost and no commitment. After the call, we prepare a proposal tailored to your needs.',
  },
  {
    question: 'How much does a website cost?',
    answer:
      'Pricing depends on the scope, complexity, and integrations required. We do not publish fixed prices because every business is different. After a discovery call, we provide a clear proposal with scope, timeline, and investment — before any commitment is made.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'A business website typically takes 3–6 weeks from discovery to launch. Custom software projects vary from 4 weeks for focused internal tools to several months for complex systems. We provide a detailed timeline before starting every project.',
  },
  {
    question: 'Do you provide support and maintenance after launch?',
    answer:
      'Yes. We offer ongoing maintenance plans that cover updates, security, backups, and performance monitoring. We also provide support for issues that arise after launch, and continue improving the product as your business grows.',
  },
  {
    question: 'Can you automate existing systems or workflows?',
    answer:
      'Yes. We start by understanding your current workflow, then identify which repetitive tasks are worth automating. We integrate with the tools you already use — CRMs, email, WhatsApp, spreadsheets — and build automation that runs reliably without constant manual intervention.',
  },
  {
    question: 'Do you work with international clients?',
    answer:
      'Yes. We work with clients across different time zones. Discovery calls and project communication are managed via video calls, email, and asynchronous updates to suit your schedule.',
  },
  {
    question: 'Can you build custom software for a small business?',
    answer:
      'Yes. Some of our most effective projects are straightforward internal tools that save a small team significant time each week. The right solution does not need to be complex — it needs to fit the business.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i)
  }

  return (
    <section style={{ padding: '120px 24px' }}>
      <div className="max-w-[1280px] mx-auto">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 64,
            alignItems: 'flex-start',
          }}
        >
          {/* Left column — heading */}
          <div>
            <FadeUp>
              <Badge>Common Questions</Badge>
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
                }}
              >
                Questions you might have
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p
                style={{
                  fontSize: 16,
                  color: '#94A3B8',
                  lineHeight: 1.75,
                  marginTop: 16,
                }}
              >
                If your question is not here, please{' '}
                <a
                  href="/contact"
                  style={{ color: '#7EF0A2', textDecoration: 'none' }}
                >
                  get in touch
                </a>{' '}
                — we are happy to help.
              </p>
            </FadeUp>
          </div>

          {/* Right column — accordion */}
          <FadeUp delay={0.15}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {faqs.map((faq, i) => {
                const isOpen = openIndex === i
                return (
                  <div
                    key={i}
                    style={{
                      borderBottom: '1px solid rgba(255,255,255,0.07)',
                    }}
                  >
                    <button
                      id={`faq-btn-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => toggle(i)}
                      style={{
                        width: '100%',
                        background: 'none',
                        border: 'none',
                        padding: '20px 0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 16,
                        cursor: 'none',
                        textAlign: 'left',
                      }}
                    >
                      <span
                        style={{
                          fontSize: 16,
                          fontWeight: 500,
                          color: isOpen ? '#F8FAFC' : '#CBD5E1',
                          lineHeight: 1.4,
                          transition: 'color 0.2s',
                        }}
                      >
                        {faq.question}
                      </span>
                      <span
                        style={{
                          flexShrink: 0,
                          color: isOpen ? '#7EF0A2' : '#475569',
                          transition: 'color 0.2s',
                        }}
                      >
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${i}`}
                          role="region"
                          aria-labelledby={`faq-btn-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p
                            style={{
                              fontSize: 15,
                              color: '#94A3B8',
                              lineHeight: 1.75,
                              paddingBottom: 20,
                            }}
                          >
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
