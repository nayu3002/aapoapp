import type { Metadata } from 'next'
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react'
import Navigation from '@/components/sections/Navigation'
import Footer from '@/components/sections/Footer'


export const metadata: Metadata = {
  title: 'Contact Us — AapoApp',
  description:
    'Book a discovery call or send an enquiry. We reply to all messages within 24 hours.',
  alternates: { canonical: 'https://aapoapp.com/contact' },
  openGraph: {
    title: 'Contact AapoApp',
    description: 'Book a discovery call or send an enquiry.',
    url: 'https://aapoapp.com/contact',
  },
}

export default function ContactPage() {
  return (
    <main>
      <Navigation />
      <section
        style={{
          padding: '160px 5% 120px',
        }}
      >
        <div className="max-w-[1280px] mx-auto">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 80,
            }}
          >
            {/* Left Col — Copy & Contact Info */}
            <div>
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
                Get in Touch
              </span>
              <h1
                style={{
                  fontSize: 'clamp(36px, 5vw, 56px)',
                  fontWeight: 600,
                  color: '#F8FAFC',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.1,
                  marginBottom: 24,
                }}
              >
                Let&rsquo;s discuss your project
              </h1>
              <p
                style={{
                  fontSize: 18,
                  color: '#CBD5E1',
                  lineHeight: 1.75,
                  marginBottom: 48,
                }}
              >
                The best way to start is with a Discovery Call. We will discuss your current processes, what is slowing you down, and whether we are the right fit to help.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(37,99,235,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Mail size={20} color="#60A5FA" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: 16, fontWeight: 600, color: '#F8FAFC', marginBottom: 4 }}>Email</h3>
                    <a href="mailto:nayan@aapoapp.com" style={{ fontSize: 15, color: '#94A3B8', textDecoration: 'none' }}>
                      nayan@aapoapp.com
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(37,99,235,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Phone size={20} color="#60A5FA" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: 16, fontWeight: 600, color: '#F8FAFC', marginBottom: 4 }}>WhatsApp / Phone</h3>
                    <a href="https://wa.me/919960652844" target="_blank" rel="noopener noreferrer" style={{ fontSize: 15, color: '#94A3B8', textDecoration: 'none' }}>
                      +91 99606 52844
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col — Booking / Form (Using Calendly for MVP) */}
            <div>
              <div
                style={{
                  background: '#1E293B',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 20,
                  padding: 40,
                }}
              >
                <h2 style={{ fontSize: 24, fontWeight: 600, color: '#F8FAFC', marginBottom: 16 }}>
                  Book a Discovery Call
                </h2>
                <p style={{ fontSize: 15, color: '#94A3B8', lineHeight: 1.7, marginBottom: 32 }}>
                  Pick a time that works for you. The call takes 30 minutes and happens over Google Meet.
                </p>
                <a
                  href="https://calendly.com/aapoapp-audit-call/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient"
                  style={{
                    color: '#0F172A',
                    fontWeight: 600,
                    padding: '16px 5%',
                    borderRadius: 12,
                    fontSize: 16,
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    textDecoration: 'none',
                    width: '100%',
                  }}
                >
                  Open Calendar
                  <ArrowRight size={16} />
                </a>
                <p style={{ fontSize: 13, color: '#64748B', textAlign: 'center', marginTop: 16 }}>
                  Free · No obligation · Reschedule anytime
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
          <Footer />
    </main>
  )
}
