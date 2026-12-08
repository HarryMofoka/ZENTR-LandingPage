# ZENTR — Motion-First Digital Design Studio

A dark glassmorphic agency website and interactive portfolio built with **React 19**, **Vite 7**, **Tailwind CSS v4**, and **React Router v7**.

## Features

- **Multi-Route Studio Showcase:** Landing overview (`/`), Design Experiments (`/experiment`) with interactive project detail modals, Case Studies (`/studies`) with keyboard-accessible accordions and animated metrics, Journal (`/journal`) with full-article reader modals, Connect (`/connect`), and a styled 404 page (`*`).
- **Canvas 2D Starfield & Seamless Marquees:** Twinkling starfield and 360° rotated shooting stars in `Background.jsx`, jump-free testimonial marquee, and full `prefers-reduced-motion` support across CSS, Canvas, and scroll reveals.
- **Validated Forms with Offline Fallback:** Controlled Contact and Newsletter forms backed by `src/services/forms.js` (supports `VITE_FORMS_ENDPOINT` or local `localStorage` persistence + honeypot spam check).
- **Production-Ready DX:** Google Fonts loaded directly in `index.html`, SVG favicon, Open Graph/Twitter metadata, `vercel.json` SPA rewrites, ESLint, automated tests, and GitHub Actions CI.

## Getting Started

```bash
npm install
cp .env.example .env # optional: configure VITE_FORMS_ENDPOINT
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run lint` | Run ESLint across the project |
| `npm test` | Run automated Node test suite (`tests/zentr.test.mjs`) |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview production build |

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the route and module map.

## License

[MIT](LICENSE)
