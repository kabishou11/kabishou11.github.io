# www.kabishou.com

Static personal site for **Peter Zhu** (`kabishou11`).

GitHub Pages still publishes from the `main` branch **root**. The source is a React 19 + Tailwind CSS v4 app; `npm run build` writes `index.html` and hashed assets back to the root so Pages does not need a different publish source.

- CNAME: `www.kabishou.com` (do not change)
- First screen: vanilla port of the [pepper](https://github.com/wangziyun20001018-ops/pepper) hero (pointer lens, title tilt, click-to-flip). Pepper ships no LICENSE.
- Glass controls: copied from [liquid-glass](https://github.com/bilalgursen/liquid-glass) (MIT, WebGL2). See `NOTICE.md`.
- Below the fold: About, hobbies, selected work, selected upstream PRs, contact, Snorlax sticker accents.

## Develop

```bash
npm install
npm run dev      # Vite at src/
npm run build    # Vite → dist/, then sync to the Pages root
```

Preview the Pages layout by serving the repository root after a build, not only `vite preview`.
