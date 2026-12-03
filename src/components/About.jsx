const skills = [
  {
    category: 'Languages and Frontend',
    items: ['Java', 'TypeScript', 'JavaScript', 'Python', 'SQL', 'Angular', 'React', 'NgRx'],
  },
  {
    category: 'Backend and Integration',
    items: ['Spring Boot', 'Node.js', 'Express', 'FastAPI', 'REST/SOAP', 'OpenAPI', 'Webhooks', 'Pub/Sub', 'PostgreSQL', 'Oscilar'],
  },
  {
    category: 'AI and Agents',
    items: ['Claude', 'Claude Code', 'Codex', 'Copilot', 'Gemini', 'Google ADK', 'MCP', 'RAG', 'Agent skills', 'Multi-agent workflows', 'Tool calling', 'Evaluations'],
  },
  {
    category: 'Cloud and Observability',
    items: ['GCP', 'GKE', 'Cloud Logging', 'Cloud Monitoring', 'Apigee', 'Dynatrace', 'Azure', 'Docker', 'Kubernetes', 'Helm'],
  },
  {
    category: 'DevOps, Security and Testing',
    items: ['Jenkins', 'GitHub Actions', 'Git', 'Maven', 'Gradle', 'JUnit', 'Spring Test', 'RBAC', 'SSO', 'Contract testing', 'Playwright', 'Selenium'],
  },
  {
    category: 'Data, Media and 3D',
    items: ['ChromaDB', 'Qdrant', 'Voyage AI', 'SQLite', 'Prefect', 'FFmpeg', 'Whisper', 'Three.js', 'Meshy'],
  },
]

export default function About() {
  return (
    <section className="py-24 md:py-32 px-5 sm:px-8 md:px-16 bg-muted/30" id="about">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          <div className="md:w-1/3">
            <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">03 - Approach</span>
            <h2 className="text-4xl md:text-5xl font-serif mt-4">Engineering, Accelerated by AI.</h2>
          </div>
          <div className="md:w-2/3 space-y-12">
            <div className="space-y-5 text-base md:text-lg font-light leading-relaxed">
              <p>
                At Tangerine I build client onboarding for a bank with more than 2 million clients: Java/Spring Boot
                integrations with identity and fraud vendors, decisioning workflows, Apigee policies, and the GCP
                observability that keeps them healthy in production.
              </p>
              <p className="text-muted-foreground">
                I work AI-first. I build my own tools, scripts and dashboards with AI, keep agent workflows
                token-efficient, and debug production with AI over GCP logs. Outside work the same habits power my
                projects: MCP servers, RAG and tool-calling assistants, and agent pipelines that ship real output.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-8 pt-8 border-t border-border">
              {skills.map(({ category, items }) => (
                <div key={category}>
                  <div className="flex items-center gap-4 pb-4">
                    <span className="font-mono text-[10px] uppercase tracking-widest shrink-0">{category}</span>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span key={item} className="text-xs md:text-[13px] font-light px-3 py-1.5 rounded-full border border-border bg-background/40">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
