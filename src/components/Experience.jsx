const timeline = [
  {
    period: 'Oct 2024 - Present',
    role: 'Senior Software Developer',
    company: 'Tangerine (owned by Scotiabank)',
    team: 'Client onboarding',
    type: 'Full-Time',
    current: true,
  },
  {
    period: 'Jan 2023 - Oct 2024',
    role: 'Software Developer',
    company: 'Tangerine (owned by Scotiabank)',
    team: 'Account opening',
    type: 'Full-Time',
  },
  {
    period: 'Jun 2022 - Jan 2023',
    role: 'Quality Engineer',
    company: 'Tangerine (owned by Scotiabank)',
    team: 'Test automation',
    type: 'Full-Time',
  },
  {
    period: 'May 2021 - Aug 2021',
    role: 'Digital Forensic Investigator',
    company: 'Scotiabank',
  },
]

function CurrentBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/50 px-4 py-2">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground">Current Role</span>
    </span>
  )
}

export default function Experience() {
  return (
    <section className="py-24 md:py-32 px-5 sm:px-8 md:px-16 bg-muted/30" id="experience">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">02 - Journey</span>
          <h2 className="text-4xl md:text-5xl font-serif mt-4">Professional <br />Timeline</h2>
        </div>
        <div className="space-y-0">
          {timeline.map(({ period, role, company, team, type, current }, i) => (
            <div
              key={period}
              className={`group border-t ${i === timeline.length - 1 ? 'border-b' : ''} border-border py-10 md:py-12 grid grid-cols-1 md:grid-cols-4 gap-x-8 items-baseline hover:bg-background/50 transition-colors px-4 -mx-4`}
            >
              {current && (
                <div className="md:hidden mb-4">
                  <CurrentBadge />
                </div>
              )}
              <span className="font-mono text-sm text-muted-foreground">{period}</span>
              <div className="md:col-span-2 mt-4 md:mt-0">
                {current && (
                  <div className="hidden md:block mb-3">
                    <CurrentBadge />
                  </div>
                )}
                <h3 className="text-2xl font-serif">{role}</h3>
                <p className="text-muted-foreground mt-2">
                  {company}
                  {team && <span className="text-muted-foreground/70"> · {team}</span>}
                </p>
              </div>
              {type && (
                <div className="mt-5 md:mt-0 md:text-right">
                  <span className="text-xs uppercase tracking-widest font-mono group-hover:translate-x-2 transition-transform inline-block">{type}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
