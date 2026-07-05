const techStack = [
  { name: 'Next.js', category: 'Frontend' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'React', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'Supabase', category: 'Database' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'Prisma', category: 'ORM' },
  { name: 'n8n', category: 'Automation' },
  { name: 'OpenAI', category: 'AI' },
  { name: 'Vercel', category: 'Deployment' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Resend', category: 'Email' },
]

const categoryColor: Record<string, string> = {
  Frontend: 'rgba(37,99,235,0.15)',
  Language: 'rgba(126,240,162,0.1)',
  Styling: 'rgba(37,99,235,0.15)',
  Database: 'rgba(126,240,162,0.1)',
  ORM: 'rgba(37,99,235,0.15)',
  Automation: 'rgba(126,240,162,0.1)',
  AI: 'rgba(37,99,235,0.15)',
  Deployment: 'rgba(126,240,162,0.1)',
  Backend: 'rgba(37,99,235,0.15)',
  Email: 'rgba(126,240,162,0.1)',
}

const categoryTextColor: Record<string, string> = {
  Frontend: '#93C5FD',
  Language: '#7EF0A2',
  Styling: '#93C5FD',
  Database: '#7EF0A2',
  ORM: '#93C5FD',
  Automation: '#7EF0A2',
  AI: '#93C5FD',
  Deployment: '#7EF0A2',
  Backend: '#93C5FD',
  Email: '#7EF0A2',
}

export default function TechStack() {
  return (
    <section
      style={{
        padding: '120px 24px',
        background: '#1E293B',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="max-w-[1280px] mx-auto">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 64,
            alignItems: 'center',
          }}
        >
          {/* Left — copy */}
          <div>
            <h2
              style={{
                fontSize: 'clamp(26px, 3.5vw, 42px)',
                fontWeight: 600,
                color: '#F8FAFC',
                letterSpacing: '-0.025em',
                lineHeight: 1.2,
                marginBottom: 20,
              }}
            >
              Built with trusted technologies
            </h2>
            <p
              style={{
                fontSize: 16,
                color: '#94A3B8',
                lineHeight: 1.75,
                maxWidth: 440,
              }}
            >
              We select tools based on reliability, maintainability, and long-term
              scalability — not trend-chasing. Every technology in our stack is
              well-documented, widely supported, and appropriate for production use.
            </p>
            <p
              style={{
                fontSize: 13,
                color: '#475569',
                marginTop: 20,
                fontStyle: 'italic',
              }}
            >
              These are the tools we build with — not client endorsements.
            </p>
          </div>

          {/* Right — tech grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 10,
            }}
          >
            {techStack.map((tech, i) => (
              <div
                key={i}
                style={{
                  background: '#0F172A',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 12,
                  padding: '14px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#F8FAFC',
                  }}
                >
                  {tech.name}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 500,
                    color: categoryTextColor[tech.category],
                    background: categoryColor[tech.category],
                    padding: '2px 8px',
                    borderRadius: 100,
                    display: 'inline-block',
                    letterSpacing: '0.04em',
                  }}
                >
                  {tech.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
