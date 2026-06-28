const industries = [
  'Marketing Agencies',
  'SaaS Companies',
  'E-commerce Brands',
  'Consulting Firms',
  'Real Estate',
  'B2B Startups',
  'Sales Teams',
  'Recruitment Agencies',
]

const items = [...industries, ...industries]

export default function TrustBar() {
  return (
    <div
      style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '24px 0',
        display: 'flex',
        alignItems: 'center',
        gap: 40,
        overflow: 'hidden',
      }}
    >
      {/* Static label */}
      <div
        className="shrink-0 pl-6 hidden sm:block"
        style={{
          fontSize: 12,
          color: '#64748B',
          fontWeight: 500,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}
      >
        Built for teams in
      </div>

      {/* Marquee */}
      <div
        className="relative flex-1 overflow-hidden marquee-mask"
        style={{ minWidth: 0 }}
      >
        <div className="trust-marquee-track">
          {items.map((industry, i) => (
            <span
              key={i}
              style={{
                fontSize: 13,
                color: '#475569',
                fontWeight: 500,
                letterSpacing: '0.04em',
                paddingRight: 40,
                whiteSpace: 'nowrap',
                display: 'inline-block',
              }}
            >
              {industry}
              <span style={{ marginLeft: 40, color: '#334155' }}>·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
