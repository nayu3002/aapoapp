'use client'

import CalendlyButton from '@/components/ui/CalendlyButton'

const text = '✦  Now accepting automation projects — Book an Automation Audit  →'
const repeated = Array(8).fill(text).join('   ·   ')

export default function AnnouncementBar() {
  return (
    <div
      className="w-full overflow-hidden"
      style={{
        height: 40,
        background: '#7EF0A2',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <CalendlyButton className="w-full h-full flex items-center focus:outline-none cursor-none">
        <div className="relative w-full overflow-hidden flex items-center" style={{ height: 40 }}>
          <div className="marquee-track whitespace-nowrap">
            {[...Array(4)].map((_, i) => (
              <span
                key={i}
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: '#0F172A',
                  paddingRight: 64,
                  display: 'inline-block',
                }}
              >
                {repeated}
              </span>
            ))}
          </div>
        </div>
      </CalendlyButton>
    </div>
  )
}
