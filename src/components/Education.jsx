const schools = [
  {
    school: 'Seneca College',
    credential: 'Advanced Diploma, Computer Programming and Analysis',
    dates: '2020 - 2022',
  },
  {
    school: 'York University',
    credential: 'Bachelor of Arts, Professional Writing and Marketing',
    dates: '2014 - 2019',
  },
]

export default function Education() {
  return (
    <section className="py-24 md:py-32 px-5 sm:px-8 md:px-16" id="education">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-14">
          <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">03 - Education</span>
          <h2 className="text-4xl md:text-5xl font-serif mt-4">Where I <br />Studied</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {schools.map(({ school, credential, dates }) => (
            <div key={school} className="rounded-2xl border border-border p-7 md:p-10 bg-muted/20 hover:bg-muted/40 transition-colors">
              <span className="font-mono text-sm text-muted-foreground">{dates}</span>
              <h3 className="text-2xl md:text-3xl font-serif mt-4">{school}</h3>
              <p className="text-muted-foreground mt-3 leading-relaxed">{credential}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
