const technologies = [
  'Next.js',
  'TypeScript',
  'React',
  'Tailwind CSS',
  'Supabase',
  'PostgreSQL',
  'Prisma',
  'n8n',
  'OpenAI',
  'Vercel',
  'Node.js',
  'Framer Motion',
]

const items = [...technologies, ...technologies]

export default function TrustBar() {
  return (
    <div
      style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '22px 0',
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
          fontSize: 11,
          color: '#475569',
          fontWeight: 500,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}
      >
        Built with
      </div>

      {/* Marquee */}
      <div
        className="relative flex-1 overflow-hidden marquee-mask"
        style={{ minWidth: 0 }}
      >
        <div className="trust-marquee-track">
          {items.map((tech, i) => (
            <span
              key={i}
              style={{
                fontSize: 13,
                color: '#475569',
                fontWeight: 500,
                letterSpacing: '0.03em',
                paddingRight: 48,
                whiteSpace: 'nowrap',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: 4,
                  height: 4,
                  borderRadius: '50%',
                  background: '#334155',
                  flexShrink: 0,
                }}
              />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
