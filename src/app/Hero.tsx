import { useEffect, useRef } from 'react'
import { projects } from './content'

type Motion = {
  x: number
  y: number
  rotateX: number
  rotateY: number
  rotateZ: number
}

function zero(): Motion {
  return { x: 0, y: 0, rotateX: 0, rotateY: 0, rotateZ: 0 }
}

function setTitleMotion(element: HTMLElement, motion: Motion) {
  element.style.setProperty('--title-x', `${motion.x}px`)
  element.style.setProperty('--title-y', `${motion.y}px`)
  element.style.setProperty('--title-rotate-x', `${motion.rotateX}deg`)
  element.style.setProperty('--title-rotate-y', `${motion.rotateY}deg`)
  element.style.setProperty('--title-rotate-z', `${motion.rotateZ}deg`)
  element.style.setProperty('--title-middle-x', `${motion.x * 0.08}px`)
  element.style.setProperty('--title-middle-y', `${motion.y * 0.08}px`)
  element.style.setProperty('--title-middle-rotate-x', `${motion.rotateX * 0.08}deg`)
  element.style.setProperty('--title-middle-rotate-y', `${motion.rotateY * 0.08}deg`)
  element.style.setProperty('--title-middle-rotate-z', `${motion.rotateZ * 0.08}deg`)
  element.style.setProperty('--title-signature-x', `${motion.x * -0.18}px`)
  element.style.setProperty('--title-signature-y', `${motion.y * -0.18}px`)
  element.style.setProperty('--title-signature-rotate-x', `${motion.rotateX * -0.18}deg`)
  element.style.setProperty('--title-signature-rotate-y', `${motion.rotateY * -0.18}deg`)
  element.style.setProperty('--title-signature-rotate-z', `${motion.rotateZ * -0.18}deg`)
}

function orbRadius(width: number, height: number) {
  const gap = 10
  const preferred = Math.min(170, Math.max(width * 0.11, 115))
  const mobile = width <= 768 ? width * 0.35 : preferred
  const bound = Math.max(0, Math.min(width / 2 - gap, height / 2 - gap))
  return Math.min(preferred, mobile, bound)
}

function clampOrb(point: { x: number; y: number }, width: number, height: number, radius: number) {
  const inset = radius + 10
  return {
    x: width <= inset * 2 ? width / 2 : Math.max(inset, Math.min(point.x, width - inset)),
    y: height <= inset * 2 ? height / 2 : Math.max(inset, Math.min(point.y, height - inset)),
  }
}

export function Hero() {
  const frameRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const flipCard = frame.querySelector<HTMLElement>('.hero-flip')
    const frontFace = frame.querySelector<HTMLElement>('.hero-front')
    const aboutFace = frame.querySelector<HTMLElement>('.hero-about')
    const maskLayer = frame.querySelector<HTMLElement>('.hero-lens')
    if (!flipCard || !frontFace || !aboutFace || !maskLayer) return

    const titleSmoothing = 0.12
    const orbSmoothing = 0.1
    const orbSizeSmoothing = 0.16
    let animationId: number | null = null
    let target = { x: -300, y: -300 }
    let position = { x: -300, y: -300 }
    let radius = 0
    let targetRadius = 0
    let titleTarget = zero()
    let titleMotion = zero()
    let isPointerInside = false
    let hasPointerPosition = false
    let reducedMotion = false
    let canFollowPointer = false
    let isFlipped = false

    function resetLensAndTilt() {
      isPointerInside = false
      hasPointerPosition = false
      titleTarget = zero()
      titleMotion = zero()
      radius = 0
      targetRadius = 0
      setTitleMotion(frontFace!, titleMotion)
      maskLayer!.style.opacity = '0'
      maskLayer!.style.setProperty('--lens-radius', '0px')
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')

    function updateInteractionPreferences() {
      reducedMotion = reducedMotionQuery.matches
      canFollowPointer = pointerQuery.matches && !reducedMotionQuery.matches
      if (!canFollowPointer) {
        resetLensAndTilt()
        if (animationId !== null) {
          cancelAnimationFrame(animationId)
          animationId = null
        }
      }
    }

    updateInteractionPreferences()
    reducedMotionQuery.addEventListener('change', updateInteractionPreferences)
    pointerQuery.addEventListener('change', updateInteractionPreferences)

    function drawMotion() {
      if (reducedMotion || !canFollowPointer) {
        setTitleMotion(frontFace!, zero())
        maskLayer!.style.opacity = '0'
        maskLayer!.style.setProperty('--lens-radius', '0px')
        animationId = null
        return
      }

      const nextTargetRadius = isPointerInside ? targetRadius : 0
      position.x += (target.x - position.x) * orbSmoothing
      position.y += (target.y - position.y) * orbSmoothing
      radius += (nextTargetRadius - radius) * orbSizeSmoothing
      titleMotion.x += (titleTarget.x - titleMotion.x) * titleSmoothing
      titleMotion.y += (titleTarget.y - titleMotion.y) * titleSmoothing
      titleMotion.rotateX += (titleTarget.rotateX - titleMotion.rotateX) * titleSmoothing
      titleMotion.rotateY += (titleTarget.rotateY - titleMotion.rotateY) * titleSmoothing
      titleMotion.rotateZ += (titleTarget.rotateZ - titleMotion.rotateZ) * titleSmoothing
      setTitleMotion(frontFace!, titleMotion)
      maskLayer!.style.setProperty('--lens-x', `${position.x}px`)
      maskLayer!.style.setProperty('--lens-y', `${position.y}px`)
      maskLayer!.style.setProperty('--lens-radius', `${Math.max(radius, 0)}px`)

      const stillMoving =
        Math.abs(target.x - position.x) > 0.2 ||
        Math.abs(target.y - position.y) > 0.2 ||
        Math.abs(nextTargetRadius - radius) > 0.2 ||
        Math.abs(titleTarget.x - titleMotion.x) > 0.02 ||
        Math.abs(titleTarget.y - titleMotion.y) > 0.02 ||
        Math.abs(titleTarget.rotateX - titleMotion.rotateX) > 0.02 ||
        Math.abs(titleTarget.rotateY - titleMotion.rotateY) > 0.02 ||
        Math.abs(titleTarget.rotateZ - titleMotion.rotateZ) > 0.02

      if (stillMoving) {
        animationId = requestAnimationFrame(drawMotion)
      } else {
        if (!isPointerInside) maskLayer!.style.setProperty('--lens-radius', '0px')
        animationId = null
      }
    }

    function handlePointerMove(event: PointerEvent) {
      if (isFlipped || event.pointerType === 'touch' || !canFollowPointer || reducedMotion) return
      const bounds = frame.getBoundingClientRect()
      const pointerPoint = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
      const nextRadius = orbRadius(bounds.width, bounds.height)
      const nextPoint = clampOrb(pointerPoint, bounds.width, bounds.height, nextRadius)
      const normalizedX = Math.max(-1, Math.min(1, (pointerPoint.x / bounds.width - 0.5) * 2))
      const normalizedY = Math.max(-1, Math.min(1, (pointerPoint.y / bounds.height - 0.5) * 2))
      if (!hasPointerPosition) {
        position = { x: nextPoint.x, y: nextPoint.y }
        radius = 0
        hasPointerPosition = true
      }
      target = nextPoint
      targetRadius = nextRadius
      titleTarget = {
        x: normalizedX * 10,
        y: normalizedY * 8,
        rotateX: normalizedY * 8,
        rotateY: normalizedX * -11,
        rotateZ: normalizedX * -4.2,
      }
      isPointerInside = true
      maskLayer!.style.opacity = '1'
      if (animationId === null) animationId = requestAnimationFrame(drawMotion)
    }

    function handlePointerLeave() {
      isPointerInside = false
      hasPointerPosition = false
      titleTarget = zero()
      maskLayer!.style.opacity = '0'
      if (animationId === null) animationId = requestAnimationFrame(drawMotion)
    }

    function syncHeroChrome() {
      const covering = frame.getBoundingClientRect().bottom > 88
      document.body.classList.toggle('hero-flipped', isFlipped && covering)
    }

    function toggleAbout() {
      isFlipped = !isFlipped
      flipCard!.classList.toggle('is-flipped', isFlipped)
      syncHeroChrome()
      frame.setAttribute('aria-pressed', isFlipped ? 'true' : 'false')
      frame.setAttribute(
        'aria-label',
        isFlipped ? 'Return to Peter Zhu home' : 'View about Peter Zhu',
      )
      if (isFlipped) {
        frontFace!.setAttribute('inert', '')
        aboutFace!.removeAttribute('inert')
        resetLensAndTilt()
        if (animationId !== null) {
          cancelAnimationFrame(animationId)
          animationId = null
        }
      } else {
        aboutFace!.setAttribute('inert', '')
        frontFace!.removeAttribute('inert')
      }
    }

    function onClick(event: MouseEvent) {
      if ((event.target as Element | null)?.closest?.('a[href]')) return
      toggleAbout()
    }

    function onKey(event: KeyboardEvent) {
      if ((event.target as Element | null)?.closest?.('a[href]')) return
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        toggleAbout()
      }
    }

    const homeLinks = Array.from(document.querySelectorAll('a[href="#home"]'))
    const onHome = () => {
      if (isFlipped) toggleAbout()
    }

    window.addEventListener('scroll', syncHeroChrome, { passive: true })
    window.addEventListener('resize', syncHeroChrome)
    syncHeroChrome()
    frame.addEventListener('pointermove', handlePointerMove)
    frame.addEventListener('pointerleave', handlePointerLeave)
    frame.addEventListener('click', onClick)
    frame.addEventListener('keydown', onKey)
    homeLinks.forEach((link) => link.addEventListener('click', onHome))

    return () => {
      reducedMotionQuery.removeEventListener('change', updateInteractionPreferences)
      pointerQuery.removeEventListener('change', updateInteractionPreferences)
      window.removeEventListener('scroll', syncHeroChrome)
      window.removeEventListener('resize', syncHeroChrome)
      frame.removeEventListener('pointermove', handlePointerMove)
      frame.removeEventListener('pointerleave', handlePointerLeave)
      frame.removeEventListener('click', onClick)
      frame.removeEventListener('keydown', onKey)
      homeLinks.forEach((link) => link.removeEventListener('click', onHome))
      if (animationId !== null) cancelAnimationFrame(animationId)
      document.body.classList.remove('hero-flipped')
    }
  }, [])

  return (
    <section
      ref={frameRef}
      id="home"
      className="hero"
      role="button"
      tabIndex={0}
      aria-pressed="false"
      aria-label="View about Peter Zhu"
    >
      <div className="hero-flip">
        <div className="hero-face hero-front">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="hero-title-base">Hello, </span>
              <span className="hero-title-middle">I’m</span>
              <span className="hero-title-signature"> Peter Zhu</span>
            </h1>
            <p className="hero-subtitle">Inference · retrieval · agents · Suzhou</p>
          </div>
          <figure className="snorlax snorlax--sleep" aria-hidden="true">
            <img src="/assets/img/snorlax/sleep-side.png" alt="" width={357} height={271} decoding="async" />
          </figure>
          <p className="hero-prompt">
            SCROLL / <span className="hero-prompt-move">MOVE / </span>CLICK
          </p>
          <div className="hero-lens" aria-hidden="true">
            <div className="hero-content">
              <p className="hero-title is-inverted">
                <span className="hero-title-base">你好，</span>
                <span className="hero-title-middle">我是</span>
                <span className="hero-title-signature"> 朱磊</span>
              </p>
              <p className="hero-subtitle is-inverted">推理 · 检索 · Agent · 苏州</p>
            </div>
            <p className="hero-prompt is-inverted">
              SCROLL / <span className="hero-prompt-move">MOVE / </span>CLICK
            </p>
          </div>
        </div>

        <div className="hero-face hero-about" inert>
          <div className="hero-about-head">
            <h2 className="hero-about-title">关于我</h2>
            <span className="hero-about-back">点击返回 · click to return</span>
          </div>
          <div className="hero-about-copy">
            <p lang="zh-Hans">
              我是 Peter Zhu（朱磊），在苏州、在 ECARX（亿咖通，吉利控股）做大模型系统。白天把推理跑稳，把检索在关键词和向量对不上的时候也做诚实，让 Agent 的动作留得住痕迹。
            </p>
            <p>
              Most days at ECARX go into production inference, retrieval, and agents — serving models, keeping search honest when BM25 and vector scores disagree, and giving agent tools a policy trail instead of a raw pipe to the web.
            </p>
            <p lang="zh-Hans">
              开源是正经工作。GitHub 索引显示，截至 2026-12-10，我在自己仓库之外有 60 个已合并的上游 PR；另有 72 个仍开着。我自己养的仓库是能直接跑的：
            </p>
            <ul className="hero-about-projects">
              {projects.map((project) => (
                <li key={project.name}>
                  <a href={project.href} target="_blank" rel="noopener noreferrer">
                    {project.name}
                  </a>
                  {' — '}
                  {project.name === 'deepinfer-hopper'
                    ? 'Hopper / H200 inference'
                    : project.name === 'search-gateway'
                      ? 'self-hosted Web Search MCP'
                      : 'OpenSearch hybrid search (BM25 + kNN)'}
                </li>
              ))}
            </ul>
            <p>
              Off the keyboard I lift, walk the hills around Suzhou, and cook for people I like feeding. No performance — just a life next to the work.
            </p>
          </div>
          <strong className="hero-about-sign">PETER ZHU / 朱磊</strong>
        </div>
      </div>
    </section>
  )
}
