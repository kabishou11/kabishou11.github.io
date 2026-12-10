import { useEffect, useState } from 'react'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
} from '@/components/liquid-glass/glass-button-group'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import {
  aboutParagraphs,
  aboutTitle,
  contacts,
  facts,
  featuredPrs,
  hobbies,
  mergedSearchUrl,
  projects,
} from './content'
import { Hero } from './Hero'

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
        <a className="contact-pill" href="#contact">
          Say hello
        </a>
      </header>

      <main id="main">
        <Hero />

        <section id="about" className="section">
          <div className="section-inner">
            <p className="section-label">About</p>
            <h2>{aboutTitle}</h2>
            <div className="about-grid">
              <div className="about-copy reveal">
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
              <div className="about-side-col">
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

            <div className="hobbies">
              <p className="section-label">Hobbies</p>
              <div className="hobby-list">
                {hobbies.map((hobby) => (
                  <GlassCard
                    key={hobby.title}
                    className={`hobby reveal p-6${'cook' in hobby && hobby.cook ? ' hobby--cook' : ''}`}
                  >
                    <h3>
                      {hobby.title} <span lang="zh-Hans">{hobby.titleZh}</span>
                    </h3>
                    <p>{hobby.body}</p>
                    {'cook' in hobby && hobby.cook ? (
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
                    ) : null}
                  </GlassCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="section-inner">
            <div className="section-head">
              <div>
                <p className="section-label">Selected work</p>
                <h2>Public tools</h2>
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

            <div className="work-list">
              {projects.map((project) => (
                <a
                  key={project.name}
                  className="reveal"
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GlassCard className="work-card">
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

            <div className="upstream" id="upstream">
              <p className="section-label">Selected upstream PRs</p>
              <p className="upstream-lead">
                <strong>60</strong> merged upstream pull requests outside my own repositories, as of
                2026-12-10.{' '}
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
          <div className="section-inner contact-block">
            <p className="section-label">Contact</p>
            <h2>Find me</h2>
            <div className="contact-links reveal">
              {contacts.map((item) => {
                const external = item.href.startsWith('http') && !item.href.includes('kabishou.com')
                return (
                  <GlassButton key={item.href} asChild material="clear" size="md">
                    <a
                      href={item.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                    >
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
