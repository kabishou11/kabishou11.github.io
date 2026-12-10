import { mkdirSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readFile } from 'node:fs/promises'
import puppeteer from 'puppeteer-core'

const root = join(fileURLToPath(new URL('..', import.meta.url)))
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', 'http://127.0.0.1')
  let file = decodeURIComponent(url.pathname)
  if (file.endsWith('/')) file += 'index.html'
  const path = join(root, file)
  if (!path.startsWith(root)) {
    res.writeHead(403)
    res.end()
    return
  }
  try {
    const body = await readFile(path)
    res.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' })
    res.end(body)
  } catch {
    res.writeHead(404)
    res.end('not found')
  }
})

await new Promise((resolve) => server.listen(4173, '127.0.0.1', resolve))

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome-stable',
  headless: true,
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--ignore-gpu-blocklist',
    '--enable-webgl',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
  ],
})

function parseRgb(value) {
  const m = value.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/i)
  if (!m) return null
  return [Number(m[1]), Number(m[2]), Number(m[3])]
}

function luminance([r, g, b]) {
  const lin = [r, g, b].map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]
}

function contrast(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

async function inspect(page) {
  return page.evaluate(() => {
    const text = document.body.innerText
    const pill = document.querySelector('.contact-pill')
    const pattern = document.querySelector('.hero-pattern')
    const cs = pill ? getComputedStyle(pill) : null
    const ps = pattern ? getComputedStyle(pattern) : null
    return {
      title: document.title,
      hosts: document.querySelectorAll('[data-glass-host]').length,
      canvasCount: document.querySelectorAll('canvas').length,
      snorlaxCount: document.querySelectorAll('img[src*="snorlax"]').length,
      hasXiaohongshu: Boolean(document.querySelector('a[href*="xhslink.cn"]')),
      has60: text.includes('60'),
      has11667: text.includes('#11667'),
      hasSearchGateway: text.includes('search-gateway'),
      hasHardwareBlocked: /hardware-blocked/i.test(text),
      hasClickHome: /click the home/i.test(text),
      hasFactsTitle: /Facts, then the rest/i.test(text),
      has164: /\b164\b/.test(text),
      has72Open: /72 are still|Another 72|not a merge count/i.test(text),
      aboutTitle: document.querySelector('#about h2')?.textContent?.trim() || '',
      aboutCopy: Array.from(document.querySelectorAll('#about .about-copy p')).map((p) => p.textContent.trim()),
      projectBlurbs: Array.from(document.querySelectorAll('.work-card p')).map((p) => p.textContent.trim()),
      pill: pill
        ? {
            text: pill.textContent.replace(/\s+/g, ' ').trim(),
            color: cs.color,
            background: cs.backgroundColor,
            fontSize: cs.fontSize,
            whiteSpace: cs.whiteSpace,
            display: cs.display,
            width: Math.round(pill.getBoundingClientRect().width),
            height: Math.round(pill.getBoundingClientRect().height),
          }
        : null,
      pattern: pattern
        ? {
            display: ps.display,
            opacity: ps.opacity,
            fontSize: ps.fontSize,
            sample: pattern.textContent.replace(/\s+/g, ' ').trim().slice(0, 24),
          }
        : null,
    }
  })
}

mkdirSync('/opt/cursor/artifacts', { recursive: true })

const desktop = await browser.newPage()
await desktop.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
await desktop.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0', timeout: 60000 })
await desktop.waitForSelector('[data-glass-host]', { timeout: 15000 })
await new Promise((r) => setTimeout(r, 1800))
const desktopInfo = await inspect(desktop)
if (desktopInfo.pill) {
  const fg = parseRgb(desktopInfo.pill.color)
  const bg = parseRgb(desktopInfo.pill.background)
  desktopInfo.pill.contrast = fg && bg ? Number(contrast(fg, bg).toFixed(2)) : null
}
await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-hero.png', fullPage: false })
const pillEl = await desktop.$('.contact-pill')
if (pillEl) await pillEl.screenshot({ path: '/opt/cursor/artifacts/desktop-say-hello.png' })

await desktop.evaluate(() => document.getElementById('about')?.scrollIntoView())
await new Promise((r) => setTimeout(r, 900))
await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-about.png', fullPage: false })

await desktop.evaluate(() => document.getElementById('work')?.scrollIntoView())
await new Promise((r) => setTimeout(r, 900))
await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-work.png', fullPage: false })

await desktop.evaluate(() => document.getElementById('upstream')?.scrollIntoView())
await new Promise((r) => setTimeout(r, 700))
await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-prs.png', fullPage: false })

await desktop.evaluate(() => document.getElementById('contact')?.scrollIntoView())
await new Promise((r) => setTimeout(r, 700))
await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-contact.png', fullPage: false })

await desktop.evaluate(() => window.scrollTo(0, 0))
await new Promise((r) => setTimeout(r, 400))
await desktop.click('#home')
await new Promise((r) => setTimeout(r, 900))
await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-hero-flipped.png', fullPage: false })
await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-full.png', fullPage: true })

const mobile = await browser.newPage()
await mobile.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
await mobile.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0', timeout: 60000 })
await mobile.waitForSelector('[data-glass-host]', { timeout: 15000 })
await new Promise((r) => setTimeout(r, 1800))
const mobileInfo = await inspect(mobile)
if (mobileInfo.pill) {
  const fg = parseRgb(mobileInfo.pill.color)
  const bg = parseRgb(mobileInfo.pill.background)
  mobileInfo.pill.contrast = fg && bg ? Number(contrast(fg, bg).toFixed(2)) : null
}
await mobile.screenshot({ path: '/opt/cursor/artifacts/mobile-hero.png', fullPage: false })
const mobilePill = await mobile.$('.contact-pill')
if (mobilePill) await mobilePill.screenshot({ path: '/opt/cursor/artifacts/mobile-say-hello.png' })
await mobile.evaluate(() => document.getElementById('about')?.scrollIntoView())
await new Promise((r) => setTimeout(r, 800))
await mobile.screenshot({ path: '/opt/cursor/artifacts/mobile-about.png', fullPage: false })
await mobile.evaluate(() => document.getElementById('work')?.scrollIntoView())
await new Promise((r) => setTimeout(r, 800))
await mobile.screenshot({ path: '/opt/cursor/artifacts/mobile-work.png', fullPage: false })

const failures = []
for (const [name, info] of [
  ['desktop', desktopInfo],
  ['mobile', mobileInfo],
]) {
  if (info.hasHardwareBlocked) failures.push(`${name}: hardware-blocked still in copy`)
  if (info.hasClickHome) failures.push(`${name}: click-the-home still in copy`)
  if (info.hasFactsTitle) failures.push(`${name}: old About title still present`)
  if (info.has164) failures.push(`${name}: 164 still in copy`)
  if (info.has72Open) failures.push(`${name}: 72/164 methodology still in copy`)
  if (!info.pill || info.pill.text !== 'Say hello') failures.push(`${name}: Say hello text missing`)
  if (!info.pill?.contrast || info.pill.contrast < 4.5) failures.push(`${name}: Say hello contrast ${info.pill?.contrast}`)
  if (info.pattern?.display === 'none') failures.push(`${name}: hero-pattern hidden`)
  if (!info.has60 || !info.has11667 || !info.hasSearchGateway) failures.push(`${name}: missing 60 / #11667 / search-gateway`)
  if (info.snorlaxCount < 5) failures.push(`${name}: expected 5 snorlax images, got ${info.snorlaxCount}`)
  if (!info.hasXiaohongshu) failures.push(`${name}: missing Xiaohongshu link`)
}

const result = { desktopInfo, mobileInfo, failures }
writeFileSync('/opt/cursor/artifacts/verify.json', JSON.stringify(result, null, 2))
console.log(JSON.stringify(result, null, 2))

await browser.close()
server.close()
if (failures.length) {
  console.error(failures.join('\n'))
  process.exit(1)
}
