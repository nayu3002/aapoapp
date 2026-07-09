'use client'

import { motion } from 'framer-motion'
import { Database, MessageSquare, Target, Layers, FileText, Wrench } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'
import Badge from '@/components/ui/Badge'

const automations = [
  {
    icon: <Database size={22} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'CRM & Lead Workflow Automation',
    description:
      'Send new leads from forms, emails, spreadsheets, or landing pages into your CRM with the right tags, stages, and ownership.',
  },
  {
    icon: <MessageSquare size={22} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    title: 'Follow-Up & Reminder Automation',
    description:
      'Trigger follow-ups, reminders, tasks, and notifications when leads, clients, or internal processes need attention.',
  },
  {
    icon: <Target size={22} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Sales & Outreach Operations',
    description:
      'Connect outreach tools, lead lists, CRM pipelines, reply tracking, and booking workflows into one organised system.',
  },
  {
    icon: <Layers size={22} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    title: 'Reporting Workflows',
    description:
      'Generate weekly summaries, dashboards, and alerts so you can see what happened without manually collecting data.',
  },
  {
    icon: <FileText size={22} color="#2563EB" />,
    iconBg: 'rgba(37,99,235,0.15)',
    title: 'Document & Data Processing',
    description:
      'Extract, clean, classify, and route information from documents, forms, emails, and spreadsheets.',
  },
  {
    icon: <Wrench size={22} color="#7EF0A2" />,
    iconBg: 'rgba(126,240,162,0.12)',
    title: 'Internal Operations',
    description:
      'Automate repetitive admin tasks between tools like Google Sheets, Airtable, Notion, Slack, CRM systems, and email.',
  },
]

export default function WhatWeAutomate() {
  return (
    <section
      id="what-we-automate"
      style={{
        padding: '120px 5%',
        background: '#1E293B',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="max-w-[1280px] mx-auto">
        <FadeUp>
          <Badge>What We Automate</Badge>
        </FadeUp>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 48,
            alignItems: 'start',
            marginTop: 24,
          }}
        >
          {/* Left — heading + sub */}
          <div>
            <FadeUp delay={0.1}>
              <h2
                style={{
                  fontSize: 'clamp(28px, 4vw, 48px)',
                  fontWeight: 600,
                  color: '#F8FAFC',
                  letterSpacing: '-0.025em',
                  lineHeight: 1.15,
                  maxWidth: 480,
                }}
              >
                Practical automations that remove repetitive work
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p
                style={{
                  fontSize: 17,
                  color: '#CBD5E1',
                  lineHeight: 1.75,
                  marginTop: 20,
                  maxWidth: 420,
                }}
              >
                These are examples of the systems AapoApp designs and builds across sales, operations, reporting, admin, and customer workflows. Every automation connects the tools your business already uses.
              </p>
              <p
                style={{
                  fontSize: 13,
                  color: '#475569',
                  marginTop: 14,
                  fontStyle: 'italic',
                }}
              >
                Example workflows shown for clarity. Public case studies will be added as projects are completed.
              </p>
            </FadeUp>
          </div>

          {/* Right — 2-column card grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 12,
            }}
          >
            {automations.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.07, ease: [0.25, 0.1, 0.25, 1] }}
                whileHover={{ y: -3 }}
                style={{
                  background: '#0F172A',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 14,
                  padding: 32,
                  transition: 'border-color 0.2s ease, background 0.2s ease',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'rgba(255,255,255,0.13)'
                  el.style.background = '#0d1525'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'rgba(255,255,255,0.07)'
                  el.style.background = '#0F172A'
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: item.iconBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                  }}
                >
                  {item.icon}
                </div>
                <h3
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#F8FAFC',
                    marginBottom: 8,
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: 13, color: '#64748B', lineHeight: 1.65 }}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
