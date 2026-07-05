import { ArrowRight, AlertCircle } from 'lucide-react'
import Navigation from '@/components/sections/Navigation'
import Footer from '@/components/sections/Footer'

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main>
        <section
          style={{
            padding: '160px 24px 120px',
            minHeight: '70vh',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div className="max-w-[1280px] mx-auto w-full text-center">
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: 'rgba(239,68,68,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
              }}
            >
              <AlertCircle size={32} color="#F87171" />
            </div>
            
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
              Page not found
            </h1>
            
            <p
              style={{
                fontSize: 18,
                color: '#CBD5E1',
                lineHeight: 1.75,
                maxWidth: 560,
                margin: '0 auto 40px',
              }}
            >
              The page you are looking for does not exist or has been moved.
            </p>

            <a
              href="/"
              className="btn-gradient"
              style={{
                color: '#0F172A',
                fontWeight: 600,
                padding: '14px 32px',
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
        </section>
      </main>
      <Footer />
    </>
  )
}
