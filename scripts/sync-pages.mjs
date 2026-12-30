#!/usr/bin/env node
/**
 * Copy the Vite production build to the repository root so GitHub Pages
 * can keep publishing from the main-branch root. Does not touch CNAME,
 * .nojekyll, robots.txt, or sitemap.xml.
 */
import { cpSync, mkdirSync, readdirSync, rmSync, statSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const protect = new Set(['CNAME', '.nojekyll', 'robots.txt', 'sitemap.xml'])

if (!existsSync(join(dist, 'index.html'))) {
  throw new Error('dist/index.html missing — run vite build first')
}

cpSync(join(dist, 'index.html'), join(root, 'index.html'))

const assets = join(root, 'assets')
mkdirSync(assets, { recursive: true })

for (const name of readdirSync(assets)) {
  if (name === 'img') continue
  rmSync(join(assets, name), { recursive: true, force: true })
}

const distAssets = join(dist, 'assets')
if (existsSync(distAssets)) {
  for (const name of readdirSync(distAssets)) {
    cpSync(join(distAssets, name), join(assets, name), { recursive: true })
  }
}

for (const name of readdirSync(dist)) {
  if (name === 'index.html' || name === 'assets' || protect.has(name)) continue
  const from = join(dist, name)
  if (statSync(from).isFile()) {
    cpSync(from, join(root, name))
  }
}

console.log('Synced dist/ to GitHub Pages root (CNAME, .nojekyll, robots.txt, sitemap.xml left in place).')
