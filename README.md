# Chibuzor Moses Uzowuru — Portfolio

Live at **[https://uzowurumauritius-rgb.github.io/](https://uzowurumauritius-rgb.github.io/)**

Product-Minded Software & AI Systems Engineer portfolio built around two deep, interactive case studies:

- **[Yajayo](https://yajayo.com/)** — Kenya-first personal wealth-tracking and financial planning platform (Vue 3, FastAPI, PostgreSQL), featuring a live interactive KES & CBK Treasury bond net-yield simulator plus unedited app captures.
- **[Remotion Stage](https://github.com/uzowurumauritius-rgb/remotion-stage)** — Open-source (MIT) suite of 8 AI agent skills generating frame-synced 1080p animated STEM & code explainer videos, featuring an interactive 8-discipline Single-Pane Stage timeline scrubber with synchronized karaoke captions.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- GSAP (`ScrollTrigger`) + Lenis smooth scroll
- Lucide Icons

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Automatic Deployment

Every push to `main` automatically runs `.github/workflows/deploy.yml`, builds the TypeScript + Vite bundle, and publishes `dist/` directly to GitHub Pages at `https://uzowurumauritius-rgb.github.io/`.

```bash
npm run build
```
