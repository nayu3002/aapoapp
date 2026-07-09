import type { Metadata } from 'next'
import { ArrowRight, CheckCircle, Clock, Share2, Layers, AlertTriangle, UserCheck, ShieldCheck, Video, Zap, MessageSquare, Database, BarChart } from 'lucide-react'
import Navigation from '@/components/sections/Navigation'
import Footer from '@/components/sections/Footer'
import CalendlyButton from '@/components/ui/CalendlyButton'

export const metadata: Metadata = {
  title: 'AI Automation for Marketing & Lead Gen Agencies — AapoApp',
  description:
    'AapoApp helps small marketing and lead generation agencies automate campaign operations, CRM updates, reply routing, reporting, follow-ups, and internal workflows.',
  alternates: { canonical: 'https://aapoapp.com/industries/agencies/automation' },
  openGraph: {
    title: 'AI Automation for Marketing & Lead Gen Agencies — AapoApp',
    description:
      'AapoApp helps small marketing and lead generation agencies automate campaign operations, CRM updates, reply routing, reporting, follow-ups, and internal workflows.',
    url: 'https://aapoapp.com/industries/agencies/automation',
  },
}

const problems = [
  {
    title: 'Replies Get Missed',
    desc: 'Positive replies, objections, out-of-office responses, bounces, and unsubscribes are mixed together across inboxes and tools.',
    icon: <MessageSquare size={20} color="#F87171" />,
    bg: 'rgba(248,113,113,0.1)'
  },
  {
    title: 'CRM Updates Depend on Memory',
    desc: 'Lead stages, owner assignments, follow-up dates, and booked calls do not always get updated consistently.',
    icon: <Database size={20} color="#FBBF24" />,
    bg: 'rgba(251,191,36,0.1)'
  },
  {
    title: 'Reporting Takes Too Long',
    desc: 'Weekly client reports require pulling data from multiple tools, spreadsheets, and dashboards.',
    icon: <BarChart size={20} color="#34D399" />,
    bg: 'rgba(52,211,153,0.1)'
  },
  {
    title: 'Tools Do Not Talk to Each Other',
    desc: 'Clay, Apollo, Instantly, Smartlead, HubSpot, GoHighLevel, Sheets, Airtable, Slack, and other tools often need manual glue.',
    icon: <Share2 size={20} color="#60A5FA" />,
    bg: 'rgba(96,165,250,0.1)'
  },
  {
    title: 'Client Onboarding Is Repetitive',
    desc: 'New client setup, forms, folders, dashboards, campaign checklists, and internal tasks are recreated manually.',
    icon: <Layers size={20} color="#A78BFA" />,
    bg: 'rgba(167,139,250,0.1)'
  },
  {
    title: 'Follow-Ups Are Easy to Forget',
    desc: 'Important tasks depend on someone remembering what needs to happen next.',
    icon: <Clock size={20} color="#F472B6" />,
    bg: 'rgba(244,114,182,0.1)'
  }
]

const whatWeAutomate = [
  {
    title: 'Reply Routing',
    desc: 'Classify campaign replies and route positive replies, objections, bounces, out-of-office messages, and unsubscribes to the right place.',
  },
  {
    title: 'CRM & Pipeline Updates',
    desc: 'Update contacts, companies, deal stages, owners, notes, and follow-up tasks automatically when campaign activity changes.',
  },
  {
    title: 'Client Reporting',
    desc: 'Generate weekly summaries, campaign snapshots, internal alerts, and client-ready reporting workflows.',
  },
  {
    title: 'Lead List Operations',
    desc: 'Clean, tag, deduplicate, enrich, and prepare lead lists before they move into outreach tools or CRMs.',
  },
  {
    title: 'Follow-Up Workflows',
    desc: 'Create reminders, tasks, Slack alerts, email follow-ups, and calendar actions when a lead or client needs attention.',
  },
  {
    title: 'Client Onboarding',
    desc: 'Automate intake forms, folder creation, task setup, tool checklists, internal notifications, and campaign preparation steps.',
  },
  {
    title: 'Internal Team Alerts',
    desc: 'Send Slack or email alerts when high-priority replies, booked calls, failed automations, or overdue tasks need attention.',
  },
  {
    title: 'Data Sync Between Tools',
    desc: 'Connect spreadsheets, CRMs, outreach tools, forms, dashboards, and communication tools into cleaner workflows.',
  }
]

const workflows = [
  {
    title: 'Positive Reply Routing',
    flow: 'Cold email reply → AI classifies intent → positive reply tagged → CRM stage updated → Slack alert sent → follow-up task created',
    desc: 'Helps teams respond faster to interested prospects without manually checking every reply.'
  },
  {
    title: 'Weekly Client Reporting',
    flow: 'Campaign data → spreadsheet / API pull → summary generated → dashboard updated → client report draft created → team notified',
    desc: 'Reduces the time spent collecting campaign data and preparing recurring client updates.'
  },
  {
    title: 'Lead List Cleanup',
    flow: 'Raw lead list → duplicate check → field cleanup → enrichment tags → validation status → outreach-ready sheet',
    desc: 'Creates a cleaner handoff between research, enrichment, and campaign launch.'
  },
  {
    title: 'Client Onboarding Automation',
    flow: 'Signed client → intake form sent → project folder created → CRM record updated → internal tasks assigned → kickoff reminder scheduled',
    desc: 'Reduces repetitive setup work every time a new client starts.'
  }
]

const howItWorks = [
  {
    title: 'Workflow Review',
    desc: 'We review your current campaign delivery process, tools, spreadsheets, CRM, reporting, and follow-up workflow.',
  },
  {
    title: 'Bottleneck Map',
    desc: 'We identify where time is being lost, where work is repeated, and where leads or client tasks can fall through the cracks.',
  },
  {
    title: 'Automation Plan',
    desc: 'You get a clear plan showing what can be automated, which tools should connect, and what should stay manual.',
  },
  {
    title: 'Build & Test',
    desc: 'We build the automation, test it with real scenarios, document the workflow, and make sure failure points are handled.',
  },
  {
    title: 'Handover or Support',
    desc: 'You receive documentation and training. Ongoing monitoring and maintenance can be added if needed.',
  }
]

const toolsWeConnect = [
  {
    category: 'Outreach & Lead Tools',
    tools: ['Instantly', 'Smartlead', 'Apollo', 'Clay', 'Lemlist', 'Email accounts', 'Google Workspace', 'Microsoft 365']
  },
  {
    category: 'CRM & Pipeline',
    tools: ['HubSpot', 'Pipedrive', 'GoHighLevel', 'Airtable', 'Notion', 'Google Sheets']
  },
  {
    category: 'Communication',
    tools: ['Slack', 'Gmail', 'Outlook', 'Calendly', 'Google Calendar']
  },
  {
    category: 'Automation & Data',
    tools: ['n8n', 'Make', 'Zapier', 'APIs', 'Webhooks', 'Databases']
  }
]

const whatThisIsNot = [
  {
    title: 'Not a Lead Gen Agency',
    desc: 'We do not replace your campaign strategy, offer, or client delivery. We help automate the backend workflows that support them.',
  },
  {
    title: 'Not a Fake AI Promise',
    desc: 'No exaggerated claims, fake guarantees, or “AI will run your agency” messaging.',
  },
  {
    title: 'Not a Template Automation Pack',
    desc: 'Every workflow is mapped around your tools, process, clients, and team responsibilities.',
  },
  {
    title: 'Not a Black Box',
    desc: 'Automations are documented, tested, and explained so your team understands what is happening.',
  }
]

const proofWithoutFake = [
  {
    title: 'Anonymized Previous Work',
    desc: 'Similar internal workflow systems have been built in previous professional roles. Details are anonymized to respect confidentiality.',
    icon: <ShieldCheck size={24} color="#7EF0A2" />
  },
  {
    title: 'Demo Workflows',
    desc: 'Agency-specific demo systems can be shared to show how reply routing, CRM updates, reporting, and onboarding automations work.',
    icon: <Video size={24} color="#60A5FA" />
  },
  {
    title: 'Current Client Work',
    desc: 'AapoApp is currently delivering real client work, with public case studies added only when approved.',
    icon: <CheckCircle size={24} color="#A78BFA" />
  }
]

export default function AgencyAutomationPage() {
  return (
    <main>
      <Navigation />

      {/* 1. Hero */}
      <section style={{ padding: '180px 5% 100px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto text-center">
          <div style={{ maxWidth: 840, margin: '0 auto' }}>
            <span
              style={{
                display: 'inline-flex',
                border: '1px solid rgba(126,240,162,0.3)',
                background: 'rgba(126,240,162,0.1)',
                color: '#7EF0A2',
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.08em',
                padding: '6px 16px',
                borderRadius: 100,
                textTransform: 'uppercase',
                marginBottom: 24,
              }}
            >
              AI Automation for Agencies
            </span>
            <h1
              style={{
                fontSize: 'clamp(36px, 6vw, 68px)',
                fontWeight: 600,
                color: '#F8FAFC',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                marginBottom: 28,
              }}
            >
              Automate the Manual Work Behind Client Campaigns
            </h1>
            <p
              style={{
                fontSize: 20,
                color: '#CBD5E1',
                lineHeight: 1.7,
                maxWidth: 720,
                margin: '0 auto 48px',
              }}
            >
              AapoApp helps small marketing and lead generation agencies automate lead handling, reply routing, CRM updates, follow-ups, reporting, and internal workflows — so your team spends less time managing tools and more time serving clients.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', alignItems: 'center' }}>
              <CalendlyButton
                className="btn-gradient cursor-none hover:opacity-90"
                style={{
                  color: '#0F172A',
                  fontWeight: 600,
                  padding: '16px 36px',
                  borderRadius: 10,
                  fontSize: 16,
                  border: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  transition: 'opacity 0.2s',
                } as React.CSSProperties}
              >
                Book an Agency Automation Audit
                <ArrowRight size={16} />
              </CalendlyButton>

              <a
                href="#what-we-automate"
                className="hover:border-white/30 hover:text-[#F8FAFC]"
                style={{
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#CBD5E1',
                  padding: '16px 32px',
                  borderRadius: 10,
                  fontSize: 16,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  transition: 'border-color 0.2s, color 0.2s',
                }}
              >
                See What We Automate
              </a>
            </div>
            
            <p style={{ fontSize: 13, color: '#64748B', marginTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <CheckCircle size={14} color="#7EF0A2" /> Founder-led setup <span style={{ opacity: 0.3 }}>·</span> Practical automations <span style={{ opacity: 0.3 }}>·</span> No fake growth promises
            </p>
          </div>
        </div>
      </section>

      {/* 2. Problem */}
      <section style={{ padding: '100px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <div style={{ maxWidth: 700, marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 20 }}>
              Agency Operations Get Messy Fast
            </h2>
            <p style={{ fontSize: 18, color: '#94A3B8', lineHeight: 1.7 }}>
              Small agencies often start with a simple delivery process. Then client campaigns grow, tools multiply, and the team starts losing time to manual updates, spreadsheet cleanup, reply tracking, reporting, and follow-ups.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 24,
            }}
          >
            {problems.map((p, i) => (
              <div
                key={i}
                style={{
                  background: '#0F172A',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 16,
                  padding: 32,
                }}
              >
                <div style={{ width: 48, height: 48, borderRadius: 12, background: p.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                  {p.icon}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 600, color: '#F8FAFC', marginBottom: 12 }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: 15, color: '#94A3B8', lineHeight: 1.6 }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Automate */}
      <section id="what-we-automate" style={{ padding: '100px 5%', background: '#1E293B', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <div style={{ maxWidth: 700, marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 20 }}>
              What We Automate for Agencies
            </h2>
            <p style={{ fontSize: 18, color: '#94A3B8', lineHeight: 1.7 }}>
              Practical workflows that reduce manual work across campaign delivery, reporting, CRM, and client operations.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 20,
            }}
          >
            {whatWeAutomate.map((w, i) => (
              <div
                key={i}
                style={{
                  background: 'rgba(15,23,42,0.6)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: 16,
                  padding: 32,
                }}
              >
                <h3 style={{ fontSize: 17, fontWeight: 600, color: '#F8FAFC', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Zap size={16} color="#7EF0A2" />
                  {w.title}
                </h3>
                <p style={{ fontSize: 15, color: '#94A3B8', lineHeight: 1.6 }}>
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Example Agency Workflows */}
      <section style={{ padding: '100px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <div style={{ maxWidth: 740, marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 20 }}>
              Example Agency Workflows
            </h2>
            <p style={{ fontSize: 18, color: '#94A3B8', lineHeight: 1.7 }}>
              These are examples of systems AapoApp can design and build. Public case studies will be added as client projects are completed and approved.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {workflows.map((w, i) => (
              <div
                key={i}
                style={{
                  background: '#0F172A',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 16,
                  padding: 40,
                }}
              >
                <h3 style={{ fontSize: 20, fontWeight: 600, color: '#F8FAFC', marginBottom: 16 }}>
                  Workflow {i + 1}: {w.title}
                </h3>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px 24px', borderRadius: 10, border: '1px dashed rgba(255,255,255,0.1)', marginBottom: 20 }}>
                  <p style={{ fontSize: 15, color: '#7EF0A2', fontFamily: 'monospace', lineHeight: 1.6, display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {w.flow.split(' → ').map((step, idx, arr) => (
                      <span key={idx} style={{ display: 'inline-flex', alignItems: 'center' }}>
                        {step}
                        {idx < arr.length - 1 && <ArrowRight size={14} style={{ marginLeft: 8, opacity: 0.5 }} />}
                      </span>
                    ))}
                  </p>
                </div>
                <p style={{ fontSize: 16, color: '#CBD5E1', lineHeight: 1.6 }}>
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, color: '#64748B', marginTop: 24, fontStyle: 'italic' }}>
            Example workflows shown for clarity. They are not presented as completed client case studies.
          </p>
        </div>
      </section>

      {/* 5. How It Works */}
      <section style={{ padding: '100px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 48, textAlign: 'center' }}>
            How the Automation Audit Works
          </h2>
          
          <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 0 }}>
            {howItWorks.map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: 24, padding: '32px 0', borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(37,99,235,0.15)', color: '#93C5FD', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 600, flexShrink: 0 }}>
                  {i + 1}
                </div>
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 600, color: '#F8FAFC', marginBottom: 12 }}>{step.title}</h3>
                  <p style={{ fontSize: 16, color: '#94A3B8', lineHeight: 1.7 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Tools We Connect */}
      <section style={{ padding: '100px 5%', background: '#1E293B', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <div style={{ maxWidth: 700, marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 20 }}>
              Tools We Can Work With
            </h2>
            <p style={{ fontSize: 18, color: '#94A3B8', lineHeight: 1.7 }}>
              AapoApp works with the tools your agency already uses. Automations can be built with n8n, Make, APIs, and custom code depending on the workflow.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 24,
            }}
          >
            {toolsWeConnect.map((category, i) => (
              <div
                key={i}
                style={{
                  background: 'rgba(15,23,42,0.6)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: 16,
                  padding: 32,
                }}
              >
                <h3 style={{ fontSize: 15, fontWeight: 600, color: '#F8FAFC', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 20, opacity: 0.8 }}>
                  {category.category}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {category.tools.map((tool, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#CBD5E1', fontSize: 15 }}>
                      <CheckCircle size={14} color="#7EF0A2" style={{ opacity: 0.7 }} />
                      {tool}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. What This Is Not */}
      <section style={{ padding: '100px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <div style={{ maxWidth: 700, marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 20 }}>
              What This Is Not
            </h2>
            <p style={{ fontSize: 18, color: '#94A3B8', lineHeight: 1.7 }}>
              AapoApp is not another lead generation agency competing with your offer. We help build the operational layer behind your campaigns so your team can deliver with less manual work.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 20,
            }}
          >
            {whatThisIsNot.map((w, i) => (
              <div
                key={i}
                style={{
                  background: 'rgba(239,68,68,0.03)',
                  border: '1px solid rgba(239,68,68,0.15)',
                  borderRadius: 16,
                  padding: 32,
                }}
              >
                <h3 style={{ fontSize: 17, fontWeight: 600, color: '#FCA5A5', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <AlertTriangle size={16} />
                  {w.title}
                </h3>
                <p style={{ fontSize: 15, color: '#94A3B8', lineHeight: 1.6 }}>
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Founder-Led Credibility */}
      <section style={{ padding: '100px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <div
            style={{
              background: 'linear-gradient(145deg, rgba(37,99,235,0.1), rgba(15,23,42,0))',
              border: '1px solid rgba(37,99,235,0.2)',
              borderRadius: 24,
              padding: '64px 5%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <UserCheck size={40} color="#60A5FA" style={{ marginBottom: 24 }} />
            <h2 style={{ fontSize: 'clamp(26px, 3vw, 36px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 24, maxWidth: 600 }}>
              Founder-Led, Engineering-First Delivery
            </h2>
            <p style={{ fontSize: 18, color: '#CBD5E1', lineHeight: 1.7, maxWidth: 800, marginBottom: 24 }}>
              You work directly with Nayan, the engineer designing and building your automation system. No account manager handoffs, no vague outsourcing layer, and no black-box setup. Every workflow is mapped, documented, tested, and built around how your agency actually operates.
            </p>
            <p style={{ fontSize: 15, color: '#94A3B8', fontStyle: 'italic', maxWidth: 600 }}>
              AapoApp is early as a company, but the work is not experimental. The company is new; the engineering experience is not.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Proof Without Fake Case Studies */}
      <section style={{ padding: '100px 5%', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1280px] mx-auto">
          <div style={{ maxWidth: 700, marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.02em', marginBottom: 20 }}>
              Early Company. Honest Proof.
            </h2>
            <p style={{ fontSize: 18, color: '#94A3B8', lineHeight: 1.7 }}>
              AapoApp is still early, so public agency case studies are not shown until real projects are completed and approved. Instead, we can walk through anonymized previous-work examples, demo workflows, and current client delivery where relevant.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 24,
            }}
          >
            {proofWithoutFake.map((p, i) => (
              <div
                key={i}
                style={{
                  background: '#0F172A',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 16,
                  padding: 36,
                }}
              >
                <div style={{ marginBottom: 20 }}>
                  {p.icon}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 600, color: '#F8FAFC', marginBottom: 12 }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: 15, color: '#94A3B8', lineHeight: 1.6 }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Final CTA */}
      <section style={{ padding: '120px 5%', textAlign: 'center' }}>
        <div className="max-w-[1280px] mx-auto">
          <div style={{ maxWidth: 640, margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 48px)', fontWeight: 600, color: '#F8FAFC', letterSpacing: '-0.03em', marginBottom: 20 }}>
              Want to Reduce Manual Work Inside Your Agency?
            </h2>
            <p style={{ fontSize: 18, color: '#94A3B8', lineHeight: 1.7, marginBottom: 40 }}>
              Book an Agency Automation Audit. We will review your current workflow, identify practical automation opportunities, and show where your team can save time without adding more tools.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', alignItems: 'center' }}>
              <CalendlyButton
                className="btn-gradient cursor-none hover:opacity-90 hover:scale-105"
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
                  transition: 'transform 0.15s, opacity 0.2s',
                } as React.CSSProperties}
              >
                Book an Agency Automation Audit
                <ArrowRight size={16} />
              </CalendlyButton>

              <a
                href="/contact"
                className="hover:border-white/30 hover:text-[#F8FAFC]"
                style={{
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#CBD5E1',
                  padding: '16px 32px',
                  borderRadius: 10,
                  fontSize: 16,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  transition: 'border-color 0.2s, color 0.2s',
                }}
              >
                Contact AapoApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
