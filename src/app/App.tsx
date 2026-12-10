import { useEffect, useState, type CSSProperties } from 'react'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
} from '@/components/liquid-glass/glass-button-group'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { contacts, facts, featuredPrs, mergedSearchUrl, projects } from './content'
import { Hero } from './Hero'

const MARQUEE_COLORS = ['#0a84ff', '#ff6b3d', '#30d158', '#ff375f', '#ffd60a', '#bf5af2']

const FADE = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 1" preserveAspectRatio="none"><linearGradient id="f"><stop offset="0" stop-opacity="0"/><stop offset=".1"/><stop offset=".9"/><stop offset="1" stop-opacity="0"/></linearGradient><rect width="100" height="1" fill="url(#f)"/></svg>',
)}")`

const fadeMask: CSSProperties = {
  maskImage: FADE,
  WebkitMaskImage: FADE,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
}

function ColorRow({ shift, seconds, reverse = false }: { shift: number; seconds: number; reverse?: boolean }) {
  const pills = [...MARQUEE_COLORS, ...MARQUEE_COLORS].map((_, i) => MARQUEE_COLORS[(i + shift) % MARQUEE_COLORS.length])
  return (
    <div
      data-glass-marquee=""
      className="flex w-max"
      style={
        {
          '--glass-marquee-duration': `${seconds}s`,
          animationDirection: reverse ? 'reverse' : undefined,
        } as CSSProperties
      }
    >
      {[0, 1].map((half) => (
        <div key={half} className="flex gap-3 pr-3">
          {pills.map((colour, i) => (
            <span key={`${half}-${i}`} className="h-12 w-24 shrink-0 rounded-full" style={{ background: colour }} />
          ))}
        </div>
      ))}
    </div>
  )
}

function useReveals() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))
    if (!els.length) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => {
        el.classList.add('is-in')
        el.classList.remove('is-waiting', 'can-motion')
      })
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-in')
          entry.target.classList.remove('is-waiting')
          io.unobserve(entry.target)
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92) el.classList.add('is-in')
      else el.classList.add('is-waiting')
    })
    const id = requestAnimationFrame(() => {
      els.forEach((el) => {
        if (!el.classList.contains('is-waiting')) return
        el.classList.add('can-motion')
        io.observe(el)
      })
    })
    return () => {
      cancelAnimationFrame(id)
      io.disconnect()
    }
  }, [])
}

function useHeaderState() {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav a'))
    const sections = ['home', 'about', 'work', 'contact']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    function setActive() {
      const y = window.scrollY + 120
      let current = sections[0]?.id
      sections.forEach((sec) => {
        if (sec.offsetTop <= y) current = sec.id
      })
      links.forEach((a) => {
        const href = a.getAttribute('href') || ''
        a.classList.toggle('is-active', href === `#${current}`)
      })
    }

    function setScrolled() {
      document.body.classList.toggle('is-scrolled', window.scrollY > 48)
    }

    window.addEventListener('scroll', setActive, { passive: true })
    window.addEventListener('scroll', setScrolled, { passive: true })
    setActive()
    setScrolled()
    return () => {
      window.removeEventListener('scroll', setActive)
      window.removeEventListener('scroll', setScrolled)
      document.body.classList.remove('is-scrolled')
    }
  }, [])
}

export function App() {
  const [year] = useState(() => String(new Date().getFullYear()))
  useHeaderState()
  useReveals()

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <a className="logo" href="#home">
          PETER ZHU
        </a>
        <nav className="site-nav" aria-label="Primary">
          <GlassButtonGroup aria-label="Primary" size="md" material="clear">
            <GlassButtonGroupItem asChild>
              <a href="#home">Home</a>
            </GlassButtonGroupItem>
            <GlassButtonGroupItem asChild>
              <a href="#about">About</a>
            </GlassButtonGroupItem>
            <GlassButtonGroupItem asChild>
              <a href="#work">Work</a>
            </GlassButtonGroupItem>
            <GlassButtonGroupItem asChild>
              <a href="#contact">Contact</a>
            </GlassButtonGroupItem>
          </GlassButtonGroup>
        </nav>
        <GlassButton asChild material="tinted" size="md" className="bg-neutral-900 text-white">
          <a href="#contact">Say hello</a>
        </GlassButton>
      </header>

      <main id="main">
        <Hero />

        <section id="about" className="section">
          <div className="section-inner">
            <p className="section-label">About</p>
            <h2>Facts, then the rest of the week</h2>
            <div className="about-grid">
              <div className="about-copy reveal">
                <p>
                  I’m Peter Zhu (朱磊), in Suzhou. Click the home card to flip the bilingual note. This
                  page keeps the facts, hobbies, and the work I can point at.
                </p>
                <p>
                  At ECARX I work on large-model systems: inference that has to stay up, retrieval that
                  has to stay honest when keyword and vector signals disagree, and agents that need a
                  paper trail when they reach the web. I would rather talk about what shipped and what
                  broke than about slogans.
                </p>
                <p>
                  GitHub indexes 60 merged upstream pull requests outside my own repositories, as of
                  2026-12-10. Another 72 are still open. The 164 figure is authored pull requests
                  (open and closed) — not a merge count.
                </p>
              </div>
              <div className="about-side-col relative">
                <div aria-hidden className="color-wash pointer-events-none absolute -inset-8 -z-10">
                  <span className="absolute top-0 right-0 size-36 rounded-full bg-[#5e5ce6]/30" />
                  <span className="absolute bottom-16 left-0 size-28 rounded-full bg-[#ffd60a]/40" />
                </div>
                <GlassCard className="about-side reveal p-7">
                  <dl>
                    <dt>Name</dt>
                    <dd>{facts.name}</dd>
                    <dt>Handle</dt>
                    <dd>{facts.handle}</dd>
                    <dt>Location</dt>
                    <dd>{facts.location}</dd>
                    <dt>Work</dt>
                    <dd>{facts.work}</dd>
                    <dt>Focus</dt>
                    <dd>{facts.focus}</dd>
                  </dl>
                </GlassCard>
                <figure className="snorlax snorlax--sit" aria-hidden="true">
                  <img
                    src="/assets/img/snorlax/sit-belly.png"
                    alt=""
                    width={295}
                    height={302}
                    decoding="async"
                    loading="lazy"
                  />
                </figure>
              </div>
            </div>

            <div className="hobbies relative">
              <div aria-hidden className="color-wash pointer-events-none absolute -inset-6 -z-10 overflow-hidden rounded-[32px]">
                <span className="absolute top-4 left-[10%] size-28 rounded-full bg-[#0a84ff]/35" />
                <span className="absolute bottom-2 right-[12%] size-32 rounded-full bg-[#ff6b3d]/30" />
                <span className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 rounded-full bg-[#30d158]/25" />
              </div>
              <p className="section-label">Hobbies</p>
              <div className="hobby-list">
                <GlassCard className="hobby reveal p-6">
                  <h3>
                    Fitness <span lang="zh-Hans">健身</span>
                  </h3>
                  <p>Weights a few evenings a week. Nothing fancy — just so sitting all day doesn’t get the last word.</p>
                </GlassCard>
                <GlassCard className="hobby reveal p-6">
                  <h3>
                    Hiking <span lang="zh-Hans">徒步</span>
                  </h3>
                  <p>When the week lets go, I walk. Hills around Suzhou, or a longer trail if I can steal a weekend.</p>
                </GlassCard>
                <GlassCard className="hobby hobby--cook reveal p-6">
                  <h3>
                    Cooking <span lang="zh-Hans">做饭</span>
                  </h3>
                  <p>I cook for the people I like feeding. Simple pots, slow evenings, more rice than recipes.</p>
                  <figure className="snorlax snorlax--eat" aria-hidden="true">
                    <img
                      src="/assets/img/snorlax/eat-sign.png"
                      alt=""
                      width={278}
                      height={286}
                      decoding="async"
                      loading="lazy"
                    />
                  </figure>
                </GlassCard>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="section-inner">
            <div className="section-head">
              <div>
                <p className="section-label">Selected work</p>
                <h2>Recent projects</h2>
              </div>
              <figure className="snorlax snorlax--wave" aria-hidden="true">
                <img
                  src="/assets/img/snorlax/wave-back.png"
                  alt=""
                  width={356}
                  height={281}
                  decoding="async"
                  loading="lazy"
                />
              </figure>
            </div>

            <div
              className="work-stage relative overflow-hidden rounded-[32px] px-3 py-6 sm:px-5 sm:py-8"
              style={{
                background:
                  'linear-gradient(155deg, #0a84ff 0 18%, #5e5ce6 18% 38%, #bf5af2 38% 58%, #ff375f 58% 78%, #ff9f0a 78%)',
              }}
            >
              <div aria-hidden className="color-wash pointer-events-none absolute inset-0">
                <span className="absolute -top-10 left-[8%] size-40 rounded-full bg-[#ffd60a]" />
                <span className="absolute top-[28%] right-[6%] size-56 rounded-full bg-[#30d158]" />
                <span className="absolute -bottom-16 left-[22%] size-48 rounded-full bg-white" />
              </div>
              <div
                aria-hidden
                className="color-wash pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col justify-center gap-3 overflow-hidden"
                style={fadeMask}
              >
                <ColorRow shift={0} seconds={40} />
                <ColorRow shift={3} seconds={48} reverse />
              </div>
              <div className="work-list relative">
                {projects.map((project) => (
                  <a
                    key={project.name}
                    className="reveal"
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GlassCard live className="work-card">
                      <div className="work-card-top">
                        <h3>{project.name}</h3>
                        <span className="tag">{project.tag}</span>
                      </div>
                      <p>{project.blurb}</p>
                      <div className="link-row">
                        View on GitHub <span>→</span>
                      </div>
                    </GlassCard>
                  </a>
                ))}
              </div>
            </div>

            <div className="upstream" id="upstream">
              <p className="section-label">Selected upstream PRs</p>
              <p className="upstream-lead">
                GitHub indexes <strong>60</strong> merged upstream pull requests outside my own
                repositories, as of 2026-12-10.{' '}
                <a href={mergedSearchUrl} target="_blank" rel="noopener noreferrer">
                  See the search <span>→</span>
                </a>
              </p>
              <div className="pr-table-wrap">
                <table className="pr-table">
                  <thead>
                    <tr>
                      <th scope="col">Project</th>
                      <th scope="col">PR</th>
                      <th scope="col">What</th>
                    </tr>
                  </thead>
                  <tbody>
                    {featuredPrs.map((pr) => (
                      <tr key={`${pr.project}-${pr.number}`}>
                        <td>
                          <a href={pr.projectUrl} target="_blank" rel="noopener noreferrer">
                            {pr.project}
                          </a>
                        </td>
                        <td>
                          <a href={pr.url} target="_blank" rel="noopener noreferrer">
                            #{pr.number}
                          </a>
                          {pr.isNew ? (
                            <span className="pr-new">
                              <GlassBadge>New</GlassBadge>
                            </span>
                          ) : null}
                        </td>
                        <td>{pr.what}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="section-inner contact-block relative">
            <div aria-hidden className="color-wash pointer-events-none absolute -inset-8 -z-10 overflow-hidden rounded-[32px]">
              <span className="absolute -top-6 left-[8%] size-40 rounded-full bg-[#22d3ee]/50" />
              <span className="absolute top-4 right-[10%] size-36 rounded-full bg-[#a855f7]/45" />
              <span className="absolute -bottom-8 left-[30%] size-44 rounded-full bg-[#ec4899]/40" />
            </div>
            <p className="section-label">Contact</p>
            <h2>Find me</h2>
            <div className="contact-links reveal">
              {contacts.map((item) => {
                const external = item.href.startsWith('http') && !item.href.includes('kabishou.com')
                return (
                  <GlassButton key={item.href} asChild material="tinted" size="md" className="border border-black/15 bg-white text-neutral-900">
                    <a href={item.href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                      {item.label}
                    </a>
                  </GlassButton>
                )
              })}
            </div>
            <p className="email-line reveal">
              Prefer email? <a href="mailto:woicyou@gmail.com">woicyou@gmail.com</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-inner footer-inner">
          <div className="footer-copy">
            <strong>PETER ZHU</strong>
            <span>© {year} · kabishou11 · Suzhou</span>
          </div>
          <figure className="snorlax snorlax--curl" aria-hidden="true">
            <img
              src="/assets/img/snorlax/curl-ball.png"
              alt=""
              width={384}
              height={270}
              decoding="async"
              loading="lazy"
            />
          </figure>
        </div>
      </footer>
    </>
  )
}
