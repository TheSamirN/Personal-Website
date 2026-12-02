import { useState } from 'react'

const timeline = [
  {
    period: 'Oct 2024 - Present',
    role: 'Senior Software Developer',
    company: 'Tangerine (owned by Scotiabank)',
    team: 'Client onboarding',
    type: 'Full-Time',
    current: true,
    highlights: [
      'Launched the Tangerine Business app in November 2026 as part of its initial team, working across the whole onboarding experience, including pass/fail rules for the founders list and thousands of waitlisted businesses.',
      'Built identity-verification and fraud-screening decisioning, integrating seven vendors (TransUnion iovation, Equifax FraudIQ, Dye & Durham, Emailage, Ekata, Enstream, Incode) and building five Incode flows and five Oscilar workflows.',
      'Design Java/Spring Boot integrations with vendor and core banking systems over REST/SOAP and Pub/Sub, handling thousands of requests a day, and configure Apigee proxies and policies (OAuth 2.0, API keys, SpikeArrest/Quota, JSON/XML transformation).',
      'Serve as a primary responder for onboarding production incidents on pager duty, tracing failed applications in GCP Logs Explorer and monitoring GKE workloads with kubectl and K9s; created log-based metrics and Cloud Monitoring alerts, and build Dynatrace dashboards on latency, failures and vendor response times.',
      'Deploy onboarding services to GKE through Jenkins and GitHub Actions pipelines with Helm, and debug failed builds and deploys.',
      'Built AI-first development workflows in Copilot, now used across multiple teams, and develop Google ADK agents and multi-agent review workflows with guardrails and repeatable evaluations.',
      'Co-implemented role-based access control and SSO, safeguard customer PII and data sovereignty, and mentor a developer each year.',
    ],
    tags: ['Java', 'Spring Boot', 'Apigee', 'GCP', 'GKE', 'Pub/Sub', 'Oscilar', 'Incode', 'Dynatrace', 'Helm', 'Jenkins', 'GitHub Actions', 'Google ADK', 'Copilot'],
  },
  {
    period: 'Jan 2023 - Oct 2024',
    role: 'Software Developer',
    company: 'Tangerine (owned by Scotiabank)',
    team: 'Account opening',
    type: 'Full-Time',
    highlights: [
      'Developed client onboarding features in Angular and TypeScript (NgRx, Angular Material, SCSS) for account opening at a bank with more than 2 million clients, coordinating API contracts and authentication behavior with mobile engineers.',
      'Built Java/Spring Boot microservices and REST/SOAP integrations for authentication and CRM, documented with Swagger/OpenAPI.',
      'Led Google Analytics instrumentation across onboarding components, showing where customers drop off in each flow.',
      'Prototyped Python API orchestration and parameterized test tools that run hundreds of local test variations.',
    ],
    tags: ['Angular', 'TypeScript', 'NgRx', 'Java', 'Spring Boot', 'Node.js', 'OpenAPI', 'Google Analytics', 'Python'],
  },
  {
    period: 'Jun 2022 - Jan 2023',
    role: 'Quality Engineer',
    company: 'Tangerine (owned by Scotiabank)',
    team: 'Test automation',
    type: 'Full-Time',
    highlights: [
      'Developed reusable TypeScript page objects and data-driven test patterns for Tangerine’s web and mobile automation framework.',
      'Integrated Jira JQL with Jenkins, cutting test-job setup from 5-15 minutes to 1-3 minutes per suite.',
    ],
    tags: ['TypeScript', 'Test automation', 'Jenkins', 'Jira JQL'],
  },
  {
    period: 'May 2021 - Aug 2021',
    role: 'Digital Forensic Investigator',
    company: 'Scotiabank',
    type: 'Internship',
    highlights: [],
    tags: [],
  },
]

// On phones, long lists start collapsed to the first three highlights.
function Highlights({ items }) {
  const [open, setOpen] = useState(false)
  const limit = 3
  return (
    <>
      <ul className="mt-6 space-y-3">
        {items.map((h, i) => (
          <li
            key={h}
            className={`${!open && i >= limit ? 'hidden md:flex' : 'flex'} gap-3 text-sm leading-relaxed text-foreground/80`}
          >
            <span className="mt-[0.6rem] h-px w-3 flex-none bg-foreground/40" aria-hidden="true" />
            <span>{h}</span>
          </li>
        ))}
      </ul>
      {items.length > limit && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden mt-4 font-mono text-[10px] uppercase tracking-widest text-foreground border border-border rounded-full px-4 py-2"
          aria-expanded={open}
        >
          {open ? 'Show less' : `Show all ${items.length} highlights`}
        </button>
      )}
    </>
  )
}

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
          {timeline.map(({ period, role, company, team, type, current, highlights, tags }, i) => (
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
                {highlights.length > 0 && <Highlights items={highlights} />}
                {tags.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <span key={t} className="font-mono text-[10px] tracking-wide px-3 py-1.5 rounded-full border border-border text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-5 md:mt-0 md:text-right">
                <span className="text-xs uppercase tracking-widest font-mono group-hover:translate-x-2 transition-transform inline-block">{type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
