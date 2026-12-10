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

const desktop = await browser.newPage()
await desktop.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
await desktop.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0', timeout: 60000 })
await desktop.waitForSelector('[data-glass-host]', { timeout: 15000 })
await new Promise((r) => setTimeout(r, 1800))

const desktopInfo = await desktop.evaluate(() => {
  const canvases = Array.from(document.querySelectorAll('canvas'))
  const hosts = document.querySelectorAll('[data-glass-host]').length
  const ready = document.querySelectorAll('[data-glass-ready]').length
  const webgl = canvases.map((c) => {
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    return {
      w: c.width,
      h: c.height,
      webgl2: Boolean(c.getContext('webgl2')),
      renderer: gl ? gl.getParameter(gl.RENDERER) : null,
    }
  })
  return {
    title: document.title,
    hosts,
    ready,
    canvasCount: canvases.length,
    webgl,
    has60: document.body.innerText.includes('60'),
    has11667: document.body.innerText.includes('#11667'),
    hasSearchGateway: document.body.innerText.includes('search-gateway'),
    hasSnorlax: Boolean(document.querySelector('img[src*="snorlax"]')),
    hasXiaohongshu: Boolean(document.querySelector('a[href*="xhslink.cn"]')),
  }
})

mkdirSync('/opt/cursor/artifacts', { recursive: true })
await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-hero.png', fullPage: false })
await desktop.evaluate(() => document.getElementById('work')?.scrollIntoView())
await new Promise((r) => setTimeout(r, 1200))
await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-work.png', fullPage: false })
await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-full.png', fullPage: true })

await desktop.click('#home')
await new Promise((r) => setTimeout(r, 900))
await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-hero-flipped.png', fullPage: false })

const mobile = await browser.newPage()
await mobile.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
await mobile.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0', timeout: 60000 })
await mobile.waitForSelector('[data-glass-host]', { timeout: 15000 })
await new Promise((r) => setTimeout(r, 1800))
const mobileInfo = await mobile.evaluate(() => ({
  hosts: document.querySelectorAll('[data-glass-host]').length,
  ready: document.querySelectorAll('[data-glass-ready]').length,
  canvasCount: document.querySelectorAll('canvas').length,
  snorlaxCount: document.querySelectorAll('img[src*="snorlax"]').length,
  navHidden: getComputedStyle(document.querySelector('.site-nav')).display === 'none',
}))
await mobile.screenshot({ path: '/opt/cursor/artifacts/mobile-hero.png', fullPage: false })
await mobile.evaluate(() => document.getElementById('about')?.scrollIntoView())
await new Promise((r) => setTimeout(r, 800))
await mobile.screenshot({ path: '/opt/cursor/artifacts/mobile-about.png', fullPage: false })
await mobile.evaluate(() => document.getElementById('work')?.scrollIntoView())
await new Promise((r) => setTimeout(r, 800))
await mobile.screenshot({ path: '/opt/cursor/artifacts/mobile-work.png', fullPage: false })

writeFileSync('/opt/cursor/artifacts/verify.json', JSON.stringify({ desktopInfo, mobileInfo }, null, 2))
console.log(JSON.stringify({ desktopInfo, mobileInfo }, null, 2))

await browser.close()
server.close()
