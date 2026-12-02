import { useRef, useState } from 'react'
import Waves from './Waves'

// Featured projects: large alternating rows on desktop, a swipeable carousel on phones.
const featured = [
  {
    category: 'Live Streaming',
    title: 'wstreams',
    description: 'A live video interaction platform for Twitch streamers, built solo. Viewers record short clips in the browser, moderators review them in a real-time queue, and approved clips play on stream through OBS, rendered with the viewer’s name, avatar and branding.',
    image: '/wstreams-logo.png',
    link: '/wstreams/',
    noGrayscale: true,
    contain: true,
    mobileLogo: '/wstreams-icon.png',
    mobileLogoLeft: '/twitch-logo.svg',
  },
  {
    category: 'AI Agents · 3D Video',
    title: 'YouTube Content Factory',
    description: 'An agent-driven production pipeline that turns research into rendered 3D video essays. Agent workflows handle research, scripting and assets, a three.js renderer assembles the cut, and a numbered shot board turns my notes on each frame into the next render.',
    image: '/content-factory/cover.svg',
    link: '/content-factory/',
    noGrayscale: true,
    mobileLogo: '/youtube-logo.svg',
  },
  {
    category: 'AI / Creative Tooling',
    title: 'Everything They Said',
    description: 'The YouTube Podcast Clipper: a Python MCP server and AI studio that finds podcast appearances on YouTube, mines timestamped transcripts for the best on-topic moments, and stitches them into polished compilations for a live YouTube channel.',
    image: '/everything-they-said-cover.jpg',
    link: '/everything-they-said/',
    noGrayscale: true,
    mobileLogo: '/youtube-logo.svg',
  },
  {
    category: 'AI Agents · RAG + Tool-Use',
    title: 'Integrity 1st Automotive',
    description: 'AI assistants and reporting automation for a multi-location auto repair business in Texas: a cited RAG handbook assistant, a read-only tool-calling analytics assistant over live Tekmetric data, and scheduled Google Sheets reports.',
    image: '/local-first-agents-cover.jpg',
    link: '/local-first-agents/',
    noGrayscale: true,
    mobileLogo: '/integrity-tile.png',
  },
  {
    category: 'Data Engineering · Entity Resolution',
    title: 'Ontario Money Trail',
    description: 'A Python/SQLite ETL pipeline that unifies 1.1 million Ontario public records across government payments, political contributions, lobbying and salary disclosures, with conservative entity resolution held to a 98% precision gate.',
    image: '/ontario-money-trail/cover.svg',
    link: '/ontario-money-trail/',
    noGrayscale: true,
  },
  {
    category: 'Game Factory · Android',
    title: 'Silly Games',
    description: 'A one-person mobile game studio run as a factory. AI agents build Godot and web games from shared playbooks, a starter template and a verify loop of tests, a robot player and screenshots, with 3D assets from Meshy.',
    image: '/silly-games-cover.jpg',
    link: '/silly-games/',
    noGrayscale: true,
  },
]

// More projects: a compact card grid under the featured list.
const more = [
  {
    category: 'Web · Three.js',
    title: 'Eat Routes',
    description: 'Company website and market-data tools for a nutrition distributor: a Three.js market globe and a Node.js API that extracts USDA pricing from PDF reports.',
    image: '/eat-routes-cover.jpg',
    link: '/eat-routes/',
  },
  {
    category: 'AI Research · Analytics',
    title: 'Predikt',
    description: 'Links attributed claims to supporting evidence and market data, with Claude-assisted extraction, semantic deduplication and speaker scorecards.',
    image: '/predikt/cover.svg',
    link: '/predikt/',
  },
  {
    category: 'AI Agent · Microsoft Teams',
    title: 'Memex',
    description: 'An AI meeting assistant with semantic memory across Teams conversations: live transcription, search across past meetings and a human-approved action queue.',
    image: '/memex-cover.jpg',
    link: '/Memex/',
  },
  {
    category: '3D / Computer Vision',
    title: 'Home Splat',
    description: 'A fully offline web app that turns about 60 seconds of phone video of a room into a navigable 3D Gaussian Splat, generated on a consumer GPU.',
    image: '/home-splat-cover.png',
    link: '/home-splat/',
  },
]

function LearnMore({ link, light }) {
  return (
    <a
      className={
        light
          ? 'font-mono text-[10px] uppercase tracking-widest border border-white/40 bg-white/10 px-7 py-3 rounded-full'
          : 'inline-flex w-fit items-center font-mono text-xs uppercase tracking-widest text-foreground border border-foreground/30 bg-foreground/[0.05] rounded-full px-9 py-4 hover:bg-foreground hover:text-background transition-colors duration-300'
      }
      href={link}
    >
      <span>Learn More</span>
    </a>
  )
}

function DesktopProject({ category, title, description, image, reversed, link, noGrayscale, contain }) {
  const imgClass = `w-full aspect-video ${contain ? 'object-contain' : 'object-cover'} transition-all duration-700${noGrayscale ? '' : ' grayscale hover:grayscale-0'}`
  const text = (
    <div className={`lg:col-span-5 flex flex-col justify-center ${reversed ? 'lg:order-1 order-2 lg:pr-12 lg:text-right lg:items-end' : 'lg:pl-12'}`}>
      <span className={`${reversed ? 'self-start lg:self-end' : 'self-start'} inline-flex w-fit items-center font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/80 border border-foreground/25 bg-foreground/[0.05] rounded-full px-4 py-1.5 mb-6`}>{category}</span>
      <h3 className="text-4xl font-serif mb-6 group-hover:translate-x-4 transition-transform duration-500">{title}</h3>
      <div className="h-[1px] bg-border w-full mb-6"></div>
      <p className="text-muted-foreground mb-8 leading-relaxed">{description}</p>
      <div className={reversed ? 'self-start lg:self-end' : 'self-start'}>
        <LearnMore link={link} />
      </div>
    </div>
  )
  const media = (
    <div className={`lg:col-span-7 overflow-hidden relative flex items-center justify-center ${reversed ? 'lg:order-2 order-1' : ''}`}>
      <a href={link} aria-label={`${title} details`} className="w-[60%] block transition-transform duration-700 ease-[var(--ease-expo-out)] group-hover:scale-105 relative rounded-lg overflow-hidden">
        <img alt={title} className={imgClass} src={image} loading="lazy" />
      </a>
    </div>
  )
  return (
    <div className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24 last:mb-0 items-center overflow-hidden">
      {reversed ? <>{text}{media}</> : <>{media}{text}</>}
    </div>
  )
}

function MobileProjectCard({ category, title, description, image, link, noGrayscale, contain, mobileLogo, mobileLogoLeft }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-black min-h-[440px] h-full flex flex-col justify-end group">
      {contain ? (
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.06] via-black to-black"></div>
      ) : (
        <img
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover opacity-60${noGrayscale ? '' : ' grayscale'}`}
          src={image}
          loading="lazy"
        />
      )}
      {mobileLogoLeft && (
        <img alt="" aria-hidden="true" className="absolute top-6 left-6 h-12 w-auto object-contain object-left z-20" src={mobileLogoLeft} />
      )}
      {mobileLogo && (
        <img alt="" aria-hidden="true" className="absolute top-6 right-6 h-12 w-auto object-contain object-right z-20" src={mobileLogo} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10"></div>
      <div className="relative z-10 p-7 flex flex-col text-white">
        <span className="self-start inline-flex w-fit items-center font-mono text-[8px] tracking-[0.3em] uppercase text-white border border-white/40 bg-white/10 rounded-full px-3 py-1 mb-3">{category}</span>
        <h3 className="text-3xl font-serif mb-3">{title}</h3>
        <p className="text-xs text-white/75 leading-relaxed mb-6">{description}</p>
        <div className="flex justify-center">
          <LearnMore link={link} light />
        </div>
      </div>
    </div>
  )
}

function MoreCard({ category, title, description, image, link }) {
  return (
    <a href={link} className="group block rounded-2xl border border-border overflow-hidden bg-background/60 hover:border-foreground/30 transition-colors duration-300">
      <div className="aspect-video overflow-hidden bg-black">
        <img alt={title} src={image} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-[var(--ease-expo-out)] group-hover:scale-105" />
      </div>
      <div className="p-6">
        <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-muted-foreground">{category}</span>
        <h3 className="text-2xl font-serif mt-2 mb-3">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        <span className="inline-flex items-center gap-2 mt-5 font-mono text-[10px] uppercase tracking-widest text-foreground">
          Learn more <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </div>
    </a>
  )
}

export default function Projects({ dark }) {
  const scrollRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const scrollToCard = (index) => {
    const container = scrollRef.current
    if (!container) return
    const card = container.children[index]
    if (card) {
      container.scrollTo({ left: card.offsetLeft - container.offsetLeft - 20, behavior: 'smooth' })
      setActiveIndex(index)
    }
  }

  const handleScroll = () => {
    const container = scrollRef.current
    if (!container) return
    const cardWidth = container.children[0]?.offsetWidth || 1
    const gap = 16
    const index = Math.round(container.scrollLeft / (cardWidth + gap))
    setActiveIndex(Math.max(0, Math.min(index, featured.length - 1)))
  }

  return (
    <section className="py-20 px-5 sm:px-8 md:px-16 relative overflow-hidden" id="projects">
      <Waves
        key={dark ? 'dark' : 'light'}
        className="pointer-events-none"
        strokeColor={dark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)'}
        backgroundColor="transparent"
      />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex justify-between items-end mb-12 md:mb-24">
          <div>
            <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">01 - Selected Works</span>
            <h2 className="text-4xl md:text-5xl font-serif mt-4">Featured <br />Projects</h2>
          </div>
          <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground pb-2">{featured.length + more.length} projects</span>
        </div>

        {/* Desktop View */}
        <div className="hidden md:block">
          {featured.map((project, i) => (
            <DesktopProject key={project.title} {...project} reversed={i % 2 === 1} />
          ))}
        </div>

        {/* Mobile View */}
        <div className="md:hidden">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 gap-4 scroll-px-5"
          >
            {featured.map((project) => (
              <div key={project.title} className="flex-none w-[86%] snap-start">
                <MobileProjectCard {...project} />
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Featured projects">
            {featured.map((p, i) => (
              <button
                key={p.title}
                onClick={() => scrollToCard(i)}
                aria-label={`Show ${p.title}`}
                aria-selected={i === activeIndex}
                role="tab"
                className="py-3"
              >
                <span className={`block w-8 h-[3px] rounded-full transition-colors duration-300 ${i === activeIndex ? 'bg-foreground' : 'bg-border'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* More projects */}
        <div className="mt-20 md:mt-32">
          <div className="flex items-center gap-4 mb-8 md:mb-10">
            <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">More Projects</span>
            <div className="h-px flex-1 bg-border"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {more.map((project) => (
              <MoreCard key={project.title} {...project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
