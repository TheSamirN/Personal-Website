const techStack = [
  { category: 'Frontend', tech: 'Angular, React, TypeScript, SCSS' },
  { category: 'Backend', tech: 'Java, Spring Boot, Node.js, Python, FastAPI' },
  { category: 'AI', tech: 'Harness engineering, agentic tool-use, RAG, evals, MCP, MLOps' },
  { category: 'DevOps', tech: 'Docker, Kubernetes, GCP, Azure, CI/CD' },
  { category: 'Data', tech: 'PostgreSQL, MongoDB, ChromaDB, Whisper, ffmpeg' },
]

export default function About() {
  return (
    <section className="py-32 px-8 md:px-16 bg-muted/30" id="about">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/3">
            <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">03 - Approach</span>
            <h2 className="text-4xl md:text-5xl font-serif mt-4">Engineering, Accelerated by AI.</h2>
          </div>
          <div className="md:w-2/3 space-y-12">
            <p className="text-base md:text-lg font-light leading-relaxed">
              I build across the full stack, from responsive front-ends to backend microservices and the cloud infrastructure they run on. Increasingly I build with AI: LLM tool-use, retrieval-augmented systems, MCP servers, and autonomous agents. I work in fast iterations and ship real, end-to-end products grounded in clean code, testing, and CI/CD.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 pt-8 border-t border-border">
              {techStack.map(({ category, tech }) => (
                <div key={category} className="group">
                  <div className="flex justify-between items-end gap-6 pb-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest shrink-0">{category}</span>
                    <span className="text-sm font-light text-right">{tech}</span>
                  </div>
                  <div className="h-[1px] bg-border w-full relative">
                    <div className="absolute inset-0 bg-foreground w-full"></div>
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
