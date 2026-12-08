# ZENTR Landing Page Architecture

## Overview

ZENTR is a motion-first digital design studio showcase built with **React 19**, **Vite 7**, **Tailwind CSS v4**, and **React Router v7**.

## Route & Module Map

| Path | Responsibility |
| --- | --- |
| `src/App.jsx` | Lazy-loaded React Router v7 routes (`/`, `/experiment`, `/studies`, `/journal`, `/connect`, and `*` 404 fallback) wrapped in `<Layout />` and a visible `<Suspense>` loader. |
| `src/components/Background.jsx` | Canvas 2D twinkling starfield + rotated shooting-star wrappers (`0–360deg` angles preserved independently of `shoot` translation), respecting `prefers-reduced-motion`. |
| `src/components/Navbar.jsx` | Fixed glassmorphic navigation bar with keyboard-safe mobile menu (`aria-hidden`, `inert`, `Escape` close) and real external social links. |
| `src/components/Hero/*` | 4-column hero grid with spinning conic-gradient CTA linking to `/experiment`. |
| `src/components/AreasOfExploration/*` | Reusable `SectionSidebar` (`to` / `onClick` support) and 4 interactive capability cards linked to `/experiment`, `/studies`, and `/journal`. |
| `src/components/Testimonials/Testimonials.jsx` | Seamless infinite marquee duplicating the full `TESTIMONIALS` array for jump-free `-50%` looping. |
| `src/components/Footer/*` | Sitemap (`Home`, `Experiment`, `Studies`, `Journal`, `Connect`), external social links, dynamic copyright year, and validated `Newsletter` form. |
| `src/pages/ExperimentPage.jsx` | Portfolio grid opening an accessible project detail modal (`role="dialog"`, `Escape` close). |
| `src/pages/JournalPage.jsx` | Editorial grid opening an accessible full-article reader modal. |
| `src/pages/StudiesPage.jsx` | Keyboard-accessible case study accordions (`<button aria-expanded aria-controls>`) with reduced-motion-safe `AnimatedCounter`. |
| `src/pages/ConnectPage.jsx` | Controlled contact form with honeypot anti-spam field, inline validation, and office/team showcase. |
| `src/services/forms.js` | Environment-aware form delivery (`VITE_FORMS_ENDPOINT`) with offline `localStorage` fallback. |
| `vercel.json` | SPA fallback rewrite routing deep links to `/index.html`. |
