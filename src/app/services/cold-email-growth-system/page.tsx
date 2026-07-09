import type { Metadata } from 'next'
import { ArrowRight, CheckCircle } from 'lucide-react'
import Navigation from '@/components/sections/Navigation'
import Footer from '@/components/sections/Footer'
import CalendlyButton from '@/components/ui/CalendlyButton'

export const metadata: Metadata = {
  title: 'Cold Email Growth System — AapoApp',
  description:
    'AapoApp builds cold email, CRM, and follow-up automation systems for B2B businesses that want to manage outbound leads without manual chaos.',
  alternates: { canonical: 'https://aapoapp.com/services/cold-email-growth-system' },
  openGraph: {
    title: 'Cold Email Growth System — AapoApp',
    description:
      'AapoApp builds cold email, CRM, and follow-up automation systems for B2B businesses that want to manage outbound leads without manual chaos.',
    url: 'https://aapoapp.com/services/cold-email-growth-system',
  },
}

const problems = [
  'Leads are stored across spreadsheets and tools',
  'Replies are not tracked properly',
  'Follow-ups depend on memory',
  'Booked calls are not connected to the CRM',
  'No clear view of what is working',
  'Manual tasks slow the team down',
  'Sending infrastructure is set up casually instead of carefully',
]

const whatWeNotBuild = [
  'Not a fake guaranteed-leads service',
  'Not a spam campaign setup',
  'Not a one-size-fits-all template',
  'Not a replacement for a clear offer',
  'Not a black-box marketing agency',
  'Not a "10x growth" promise',
]

const whatWeBuild = [
  {
    title: 'Infrastructure Setup',
    description:
      'Domain, inbox, sending tool, tracking, and technical setup guidance for outbound campaigns.',
  },
  {
    title: 'CRM & Pipeline',
    description:
      'A clear pipeline to track prospects, replies, follow-ups, booked calls, and opportunities.',
  },
  {
    title: 'Lead List Workflow',
    description:
      'A structured process for importing, cleaning, tagging, and organising lead lists.',
  },
  {
    title: 'Email Sequences',
    description:
      'Campaign structure, follow-up steps, and workflow logic for outbound communication.',
  },
  {
    title: 'Reply Handling',
    description:
      'Systems to classify and route positive replies, objections, bounces, out-of-office replies, and unsubscribes.',
  },
  {
    title: 'Booking Workflow',
    description:
      'Connect positive replies to calendar booking, reminders, and CRM updates.',
  },
  {
    title: 'Reporting Dashboard',
    description:
      'A simple dashboard to understand outreach activity, response patterns, booked calls, and pipeline health.',
  },
  {
    title: 'Automation Layer',
    description:
      'Use n8n, Make, APIs, and custom workflows to reduce repeated manual steps.',
  },
]

const whoThisIsFor = [
  'Agencies',
  'Consultants',
  'B2B service providers',
  'SaaS companies',
  'Recruiting firms',
  'Local service businesses targeting other businesses',
  'Founder-led teams starting outbound for the first time',
  'Small teams that need systems before hiring sales staff',
]

const steps = [
  {
    number: '01',
    title: 'Audit',
    description:
      'We review your current outreach process, tools, offer, CRM, and follow-up workflow.',
  },
  {
    number: '02',
    title: 'System Plan',
    description:
      'We define the outreach system, pipeline stages, automations, data flow, and responsibilities.',
  },
  {
    number: '03',
    title: 'Setup',
    description:
      'We configure the tools, CRM, sequences, automations, forms, and reporting foundation.',
  },
  {
    number: '04',
    title: 'Testing',
    description:
      'We test the workflow with sample leads, replies, follow-ups, bookings, and edge cases.',
  },
  {
    number: '05',
    title: 'Launch',
    description:
      'We help you go live with the system and make sure the team knows how to use it.',
  },
  {
    number: '06',
    title: 'Improve',
    description:
      'We monitor what breaks, what slows people down, and what should be automated next.',
  },
]

const deliverables = [
  'Outbound infrastructure setup guidance',
  'CRM pipeline configuration',
  'Lead import and tagging workflow',
  'Cold email campaign workflow setup',
  'Follow-up sequence structure',
  'Reply classification process',
  'Booking workflow',
  'Automation workflows',
  'Reporting dashboard',
  'Documentation and handover',
  'Optional ongoing maintenance',
]

const tools = [
  'n8n', 'Make', 'Zapier', 'Instantly', 'Smartlead', 'Apollo',
  'Clay', 'HubSpot', 'Pipedrive', 'Airtable', 'Google Sheets',
  'Notion', 'Calendly', 'Slack', 'Gmail / Google Workspace', 'Outlook / Microsoft 365',
]

/* ── Style helpers ── */
const sectionPad = '96px 24px'
const maxW = '1200px'

const h2Style: React.CSSProperties = {
  fontSize: 'clamp(26px, 4vw, 44px)',
  fontWeight: 600,
  color: '#F8FAFC',
  letterSpacing: '-0.025em',
  lineHeight: 1.15,
  marginBottom: 20,
}

const cardStyle: React.CSSProperties = {
  background: '#1E293B',
  border: '1px solid rgba(255,255,255,0.07)',
  borderRadius: 16,
  padding: '24px 5% 20px',
}

export default function ColdEmailGrowthSystemPage() {
  return (
    <main>
      <Navigation />

      {/* ── Hero ─────────────────────────────────────── */}
      <section
        style={{
          padding: '160px 5% 96px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div style={{ maxWidth: maxW, margin: '0 auto' }}>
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
              marginBottom: 28,
            } as React.CSSProperties}
          >
            Cold Email Growth System
          </span>

          <h1
            style={{
              fontSize: 'clamp(36px, 5.5vw, 68px)',
              fontWeight: 600,
              color: '#F8FAFC',
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              maxWidth: 800,
              marginBottom: 28,
            }}
          >
            Cold Email Systems That Help B2B Businesses{' '}
            <span style={{ color: '#7EF0A2' }}>Start More Conversations</span>
          </h1>

          <p
            style={{
              fontSize: 19,
              color: '#CBD5E1',
              lineHeight: 1.75,
              maxWidth: 600,
              marginBottom: 40,
            }}
          >
            We set up the infrastructure, CRM, automations, and follow-up workflows needed to run outbound without losing track of leads.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <CalendlyButton
              className="btn-gradient cursor-none"
              style={{
                color: '#0F172A',
                fontWeight: 600,
                padding: '15px 32px',
                borderRadius: 10,
                fontSize: 16,
                border: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                transition: 'opacity 0.2s',
              } as React.CSSProperties}
              onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
                (e.currentTarget as HTMLElement).style.opacity = '0.9'
              }}
              onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
                (e.currentTarget as HTMLElement).style.opacity = '1'
              }}
            >
              Book an Automation Audit
              <ArrowRight size={16} />
            </CalendlyButton>

            <a
              href="#what-is-included"
              style={{
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#CBD5E1',
                padding: '15px 28px',
                borderRadius: 10,
                fontSize: 16,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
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
              See What&rsquo;s Included
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* ── The Problem ──────────────────────────────── */}
      <section style={{ padding: sectionPad }}>
        <div style={{ maxWidth: maxW, margin: '0 auto' }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: '#7EF0A2',
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: 16,
            }}
          >
            The Problem
          </span>
          <h2 style={{ ...h2Style, maxWidth: 640 }}>
            Outbound Fails When There Is No System Behind It
          </h2>
          <p
            style={{
              fontSize: 17,
              color: '#CBD5E1',
              lineHeight: 1.75,
              maxWidth: 600,
              marginBottom: 40,
            }}
          >
            Many businesses try cold email with a list, a sending tool, and a few templates. But without the right infrastructure, CRM, follow-up process, and reporting, leads fall through the cracks and the team loses visibility.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 10,
            }}
          >
            {problems.map((p, i) => (
              <div
                key={i}
                style={{
                  ...cardStyle,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                }}
              >
                <span style={{ color: '#EF4444', fontSize: 14, marginTop: 1, flexShrink: 0 }}>✕</span>
                <span style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.6 }}>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What We Build ────────────────────────────── */}
      <section
        id="what-is-included"
        style={{
          padding: sectionPad,
          background: '#1E293B',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div style={{ maxWidth: maxW, margin: '0 auto' }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: '#7EF0A2',
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: 16,
            }}
          >
            What We Build
          </span>
          <h2 style={{ ...h2Style, maxWidth: 560 }}>
            A Complete System for Outbound Operations
          </h2>
          <p
            style={{
              fontSize: 17,
              color: '#CBD5E1',
              lineHeight: 1.75,
              maxWidth: 560,
              marginBottom: 48,
            }}
          >
            AapoApp helps you build the operational system behind cold outreach — from setup to tracking to automation.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 16,
            }}
          >
            {whatWeBuild.map((item, i) => (
              <div
                key={i}
                style={{
                  background: '#0F172A',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  padding: 32,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: i % 2 === 0 ? 'rgba(37,99,235,0.15)' : 'rgba(126,240,162,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                    fontSize: 12,
                    fontWeight: 700,
                    color: i % 2 === 0 ? '#93C5FD' : '#7EF0A2',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: '#F8FAFC',
                    marginBottom: 10,
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: 13, color: '#64748B', lineHeight: 1.7 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who This Is For ──────────────────────────── */}
      <section style={{ padding: sectionPad }}>
        <div
          style={{
            maxWidth: maxW,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 64,
            alignItems: 'center',
          }}
        >
          <div>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: '#7EF0A2',
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: 16,
              }}
            >
              Who This Is For
            </span>
            <h2 style={{ ...h2Style, maxWidth: 480 }}>
              Built for B2B Businesses That Need a Cleaner Outbound Process
            </h2>
            <p
              style={{
                fontSize: 16,
                color: '#CBD5E1',
                lineHeight: 1.75,
                marginTop: 16,
              }}
            >
              Especially relevant for founder-led teams and small businesses starting outbound before building a full sales team.
            </p>
          </div>

          <div
            style={{
              background: '#1E293B',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 20,
              padding: '32px 28px',
            }}
          >
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {whoThisIsFor.map((item, i) => (
                <li
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    fontSize: 15,
                    color: '#CBD5E1',
                    lineHeight: 1.5,
                  }}
                >
                  <CheckCircle size={16} color="#7EF0A2" style={{ marginTop: 2, flexShrink: 0 }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── What This Is Not ─────────────────────────── */}
      <section
        style={{
          padding: sectionPad,
          background: '#1E293B',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div style={{ maxWidth: maxW, margin: '0 auto' }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: '#475569',
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: 16,
            }}
          >
            Honesty
          </span>
          <h2 style={{ ...h2Style, maxWidth: 520 }}>What This Is Not</h2>
          <p
            style={{
              fontSize: 17,
              color: '#CBD5E1',
              lineHeight: 1.75,
              maxWidth: 560,
              marginBottom: 40,
            }}
          >
            AapoApp does not sell fake lead guarantees or generic growth promises. This is not a magic campaign package. It is the technical and operational foundation that helps your team run outbound properly.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 10,
            }}
          >
            {whatWeNotBuild.map((item, i) => (
              <div
                key={i}
                style={{
                  background: '#0F172A',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 12,
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <span style={{ color: '#334155', fontSize: 14, flexShrink: 0 }}>✕</span>
                <span style={{ fontSize: 13, color: '#64748B', lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────── */}
      <section style={{ padding: sectionPad }}>
        <div style={{ maxWidth: maxW, margin: '0 auto' }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: '#7EF0A2',
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: 16,
            }}
          >
            Process
          </span>
          <h2 style={{ ...h2Style, maxWidth: 480 }}>How the Setup Works</h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 16,
              marginTop: 40,
            }}
          >
            {steps.map((step, i) => (
              <div key={i} style={cardStyle}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 16,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: '#334155',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {step.number}
                  </span>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: i % 2 === 0 ? '#93C5FD' : '#7EF0A2',
                      background: i % 2 === 0 ? 'rgba(37,99,235,0.12)' : 'rgba(126,240,162,0.1)',
                      padding: '3px 10px',
                      borderRadius: 100,
                    }}
                  >
                    {step.title}
                  </div>
                </div>
                <p style={{ fontSize: 13, color: '#64748B', lineHeight: 1.7 }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Deliverables ─────────────────────────────── */}
      <section
        style={{
          padding: sectionPad,
          background: '#1E293B',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div
          style={{
            maxWidth: maxW,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 64,
            alignItems: 'start',
          }}
        >
          <div>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: '#7EF0A2',
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: 16,
              }}
            >
              Deliverables
            </span>
            <h2 style={h2Style}>What You Get</h2>
            <p
              style={{
                fontSize: 16,
                color: '#94A3B8',
                lineHeight: 1.75,
                marginTop: 12,
              }}
            >
              Every engagement is scoped during the audit. Exact deliverables depend on your current setup and priorities.
            </p>
          </div>

          <div
            style={{
              background: '#0F172A',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 20,
              padding: '32px 28px',
            }}
          >
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {deliverables.map((d, i) => (
                <li
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    fontSize: 14,
                    color: '#CBD5E1',
                    lineHeight: 1.5,
                    paddingBottom: i < deliverables.length - 1 ? 14 : 0,
                    borderBottom: i < deliverables.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  }}
                >
                  <span style={{ color: '#7EF0A2', fontSize: 9, marginTop: 5, flexShrink: 0 }}>◆</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Tools ────────────────────────────────────── */}
      <section style={{ padding: sectionPad }}>
        <div style={{ maxWidth: maxW, margin: '0 auto' }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: '#475569',
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: 16,
            }}
          >
            Tools
          </span>
          <h2 style={{ ...h2Style, maxWidth: 480 }}>Tools We Can Work With</h2>
          <p
            style={{
              fontSize: 16,
              color: '#94A3B8',
              lineHeight: 1.75,
              maxWidth: 520,
              marginBottom: 36,
            }}
          >
            We work with the tools that fit your workflow. The system can be built using automation platforms, APIs, or custom code depending on what the business needs.
          </p>
          <p
            style={{
              fontSize: 12,
              color: '#334155',
              fontStyle: 'italic',
              marginBottom: 24,
            }}
          >
            Tool examples only — no official partnerships or certifications implied.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {tools.map((tool, i) => (
              <span
                key={i}
                style={{
                  fontSize: 13,
                  color: '#64748B',
                  background: '#1E293B',
                  border: '1px solid rgba(255,255,255,0.07)',
                  padding: '7px 14px',
                  borderRadius: 100,
                  fontWeight: 500,
                }}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Founder-Led card ─────────────────────────── */}
      <section
        style={{
          padding: sectionPad,
          background: '#1E293B',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div style={{ maxWidth: maxW, margin: '0 auto' }}>
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(37,99,235,0.07) 0%, rgba(126,240,162,0.04) 100%)',
              border: '1px solid rgba(126,240,162,0.18)',
              borderRadius: 20,
              padding: '44px 48px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 40,
              alignItems: 'center',
            }}
          >
            <div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: '#7EF0A2',
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: 14,
                }}
              >
                Founder-Led
              </span>
              <h2
                style={{
                  fontSize: 'clamp(22px, 3vw, 32px)',
                  fontWeight: 600,
                  color: '#F8FAFC',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                }}
              >
                Founder-Led, Engineering-First Delivery
              </h2>
            </div>
            <div>
              <p
                style={{
                  fontSize: 16,
                  color: '#CBD5E1',
                  lineHeight: 1.8,
                  marginBottom: 24,
                }}
              >
                You work directly with Nayan, the engineer designing and building your system. No account manager handoffs, no vague outsourcing layer, and no black-box setup. Every workflow is documented, tested, and built around the way your business actually operates.
              </p>
              <a
                href="https://www.linkedin.com/in/nayanvaid/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: '#7EF0A2',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                Nayan Vaid — LinkedIn →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────── */}
      <section style={{ padding: '120px 5%' }}>
        <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
          <h2
            style={{
              fontSize: 'clamp(32px, 5vw, 54px)',
              fontWeight: 600,
              color: '#F8FAFC',
              letterSpacing: '-0.025em',
              lineHeight: 1.1,
              marginBottom: 20,
            }}
          >
            Want to Build a Cleaner{' '}
            <span style={{ color: '#7EF0A2' }}>Outbound System?</span>
          </h2>

          <p
            style={{
              fontSize: 18,
              color: '#CBD5E1',
              lineHeight: 1.75,
              maxWidth: 520,
              margin: '0 auto 36px',
            }}
          >
            Book an Automation Audit. We will review your current process, identify where leads are getting lost, and map the simplest system to fix it.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <CalendlyButton
              className="btn-gradient cursor-none"
              style={{
                color: '#0F172A',
                fontWeight: 600,
                padding: '16px 36px',
                borderRadius: 10,
                fontSize: 17,
                border: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                transition: 'opacity 0.2s, transform 0.15s',
              } as React.CSSProperties}
              onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
                (e.currentTarget as HTMLElement).style.opacity = '0.92'
                ;(e.currentTarget as HTMLElement).style.transform = 'scale(1.03)'
              }}
              onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
                (e.currentTarget as HTMLElement).style.opacity = '1'
                ;(e.currentTarget as HTMLElement).style.transform = 'scale(1)'
              }}
            >
              Book an Automation Audit
              <ArrowRight size={16} />
            </CalendlyButton>

            <a
              href="/contact"
              style={{
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#CBD5E1',
                padding: '16px 28px',
                borderRadius: 10,
                fontSize: 16,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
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
              Contact AapoApp
              <ArrowRight size={16} />
            </a>
          </div>

          <p style={{ fontSize: 13, color: '#475569', marginTop: 20 }}>
            Free · 30 minutes · No obligation
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
