const projects = [
  {
    category: 'Live Streaming',
    title: 'wstreams',
    description: 'The first live video interaction platform for streamers. Viewers record short video clips in-browser, streamers moderate them in a real-time dashboard, and play them on stream through OBS - auto-edited with the viewer’s name, message, and branding.',
    image: '/wstreams-logo.png',
    reversed: false,
    link: '//wstreams.gg',
    external: true,
    noGrayscale: true,
    contain: true,
    mobileLogo: '/wstreams-icon.png',
    mobileLogoLeft: '/twitch-logo.svg',
  },
  {
    category: 'AI / Creative Tooling',
    title: 'Everything They Said',
    description: 'An AI studio and Model Context Protocol server that finds podcast appearances on YouTube, mines transcripts for the best on-topic moments, and stitches them into polished compilations - the engine behind a live YouTube channel.',
    image: '/everything-they-said-cover.jpg',
    reversed: true,
    link: '/everything-they-said/',
    external: true,
    noGrayscale: true,
    mobileLogo: '/youtube-logo.svg',
  },
  {
    category: 'AI Agent',
    title: 'Memex',
    description: 'An AI meeting agent that joins your Microsoft Teams calls live, transcribes conversations, searches vector memory, and handles tasks autonomously.',
    image: '/memex-icon.svg',
    reversed: false,
    link: '/Memex/',
    external: true,
    noGrayscale: true,
    mobileLogo: '/teams-logo.svg',
  },
  {
    category: 'AI Agents · RAG + Tool-Use',
    title: 'Integrity 1st Auto Agent',
    description: 'Two production-grade, private LLM agents built on the same constraints but opposite paradigms: a strict RAG chatbot that answers only from Integrity 1st Automotive’s employee handbook, and a read-only tool-use dashboard that queries 15 live business shops in plain English.',
    image: '/local-first-agents-cover.jpg',
    reversed: true,
    link: '/local-first-agents/',
    external: true,
    noGrayscale: true,
    mobileLogo: '/integrity-tile.png',
  },
  {
    category: '3D / Computer Vision',
    title: 'Home Splat',
    description: 'A fully offline web app that turns ~60 seconds of phone video of a room into a navigable 3D Gaussian Splat - generated entirely on a consumer GPU, with no cloud, accounts, or API keys.',
    image: '/home-splat-cover.png',
    reversed: false,
    link: '/home-splat/',
    external: true,
    noGrayscale: true,
  },
]

function ArrowIcon({ className }) {
  return (
    <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  )
}

function DesktopProject({ category, title, description, image, reversed, link, external, noGrayscale, contain }) {
  const linkProps = external ? { href: link || '#', target: '_blank', rel: 'noopener noreferrer' } : { href: link || '#' }
  const imgClass = `w-full aspect-video ${contain ? 'object-contain' : 'object-cover'} transition-all duration-700${noGrayscale ? '' : ' grayscale hover:grayscale-0'}`
  return (
    <div className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24 last:mb-0 items-center overflow-hidden">
      {reversed ? (
        <>
          <div className="lg:col-span-5 lg:order-1 order-2 lg:pr-12 flex flex-col justify-center lg:text-right lg:items-end">
            <span className="self-start lg:self-end inline-flex w-fit items-center font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/80 border border-foreground/25 bg-foreground/[0.05] rounded-full px-4 py-1.5 mb-6">{category}</span>
            <h3 className="text-4xl font-serif mb-6 group-hover:translate-x-4 transition-transform duration-500">{title}</h3>
            <div className="h-[1px] bg-border w-full mb-6"></div>
            <p className="text-muted-foreground mb-8 leading-relaxed">{description}</p>
            <a className="self-start lg:self-end inline-flex w-fit items-center font-mono text-xs uppercase tracking-widest text-foreground border border-foreground/30 bg-foreground/[0.05] rounded-full px-9 py-4 hover:bg-foreground hover:text-background transition-colors duration-300" {...linkProps}>
              <span>Learn More</span>
            </a>
          </div>
          <div className="lg:col-span-7 lg:order-2 order-1 overflow-hidden relative flex items-center justify-center">
            <div className="w-[60%] transition-transform duration-700 ease-[var(--ease-expo-out)] group-hover:scale-105">
              <img alt={title} className={imgClass} src={image} />
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="lg:col-span-7 overflow-hidden relative flex items-center justify-center">
            <div className="w-[60%] transition-transform duration-700 ease-[var(--ease-expo-out)] group-hover:scale-105 relative">
              <img alt={title} className={imgClass} src={image} />
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
          <div className="lg:col-span-5 lg:pl-12 flex flex-col justify-center">
            <span className="self-start inline-flex w-fit items-center font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/80 border border-foreground/25 bg-foreground/[0.05] rounded-full px-4 py-1.5 mb-6">{category}</span>
            <h3 className="text-4xl font-serif mb-6 group-hover:translate-x-4 transition-transform duration-500">{title}</h3>
            <div className="h-[1px] bg-border w-full mb-6"></div>
            <p className="text-muted-foreground mb-8 leading-relaxed">{description}</p>
            <a className="self-start inline-flex w-fit items-center font-mono text-xs uppercase tracking-widest text-foreground border border-foreground/30 bg-foreground/[0.05] rounded-full px-9 py-4 hover:bg-foreground hover:text-background transition-colors duration-300" {...linkProps}>
              <span>Learn More</span>
            </a>
          </div>
        </>
      )}
    </div>
  )
}

function MobileProjectCard({ category, title, description, image, link, external, noGrayscale, contain, mobileLogo, mobileLogoBig, mobileLogoLeft }) {
  const linkProps = { href: link || '#' }
  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl bg-black h-[400px] group">
        {mobileLogo ? (
          <>
            {contain ? (
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.06] via-black to-black"></div>
            ) : (
              <img
                alt={title}
                className={`absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000${noGrayscale ? '' : ' grayscale'}`}
                src={image}
              />
            )}
            {mobileLogoLeft && (
              <img
                alt=""
                aria-hidden="true"
                className="absolute top-6 left-6 h-12 w-auto object-contain object-left z-20"
                src={mobileLogoLeft}
              />
            )}
            <img
              alt={title}
              className={
                mobileLogoBig
                  ? 'absolute top-5 right-5 h-20 w-auto max-w-[55%] object-contain object-right z-20'
                  : 'absolute top-6 right-6 h-12 w-auto object-contain object-right z-20'
              }
              src={mobileLogo}
            />
          </>
        ) : (
          <img
            alt={title}
            className={
              contain
                ? 'absolute inset-x-0 top-0 h-[58%] w-full object-contain px-10 pt-10 group-hover:scale-105 transition-transform duration-1000'
                : `absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000${noGrayscale ? '' : ' grayscale'}`
            }
            src={image}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end text-white">
          <span className="self-start inline-flex w-fit items-center font-mono text-[8px] tracking-[0.3em] uppercase text-white border border-white/40 bg-white/10 rounded-full px-3 py-1 mb-3">{category}</span>
          <h3 className="text-3xl font-serif mb-4">{title}</h3>
          <p className="text-xs text-white/70 leading-relaxed mb-6">{description}</p>
          <div className="flex justify-center">
            <a className="font-mono text-[10px] uppercase tracking-widest border border-white/40 bg-white/10 px-7 py-3 rounded-full" {...linkProps}>Learn More</a>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useRef, useState } from 'react'
import Waves from './Waves'

export default function Projects({ dark }) {
  const scrollRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const scrollToCard = (index) => {
    const container = scrollRef.current
    if (!container) return
    const cards = container.children
    if (cards[index]) {
      cards[index].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
      setActiveIndex(index)
    }
  }

  const handleScroll = () => {
    const container = scrollRef.current
    if (!container) return
    const scrollLeft = container.scrollLeft
    const cardWidth = container.children[0]?.offsetWidth || 1
    const gap = 24 // gap-6 = 1.5rem = 24px
    const index = Math.round(scrollLeft / (cardWidth + gap))
    setActiveIndex(Math.min(index, projects.length - 1))
  }
  return (
    <section className="py-20 px-8 md:px-16 relative overflow-hidden" id="projects">
      <Waves
        key={dark ? 'dark' : 'light'}
        className="pointer-events-none"
        strokeColor={dark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)'}
        backgroundColor="transparent"
      />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex justify-between items-end mb-16 md:mb-24">
          <div>
            <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">01 - Selected Works</span>
            <h2 className="text-4xl md:text-5xl font-serif mt-4">Featured <br />Projects</h2>
          </div>
        </div>

        {/* Desktop View */}
        <div className="hidden md:block">
          {projects.map((project) => (
            <DesktopProject key={project.title} {...project} />
          ))}
        </div>

        {/* Mobile View */}
        <div className="md:hidden">
          <div ref={scrollRef} onScroll={handleScroll} className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-8 px-8 gap-6">
            {projects.map((project, i) => (
              <div key={project.title} className="flex-none w-[85%] snap-center cursor-pointer" onClick={() => scrollToCard(i)}>
                <MobileProjectCard {...project} />
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center gap-3">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollToCard(i)}
                className={`w-16 h-[3px] rounded-full transition-colors duration-300 ${
                  i === activeIndex ? 'bg-foreground' : 'bg-border'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
