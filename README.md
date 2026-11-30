# Portfolio - Ballani Venkata Manoj

Personal portfolio SPA for Ballani Venkata Manoj, an AI & Data Science Engineer. Dark-themed single-page application showcasing projects, services, and contact information with interactive UI animations.

## Tech Stack

- **React 19** + **Vite 6** (build tool) + **TypeScript 5.7** (strict)
- **Tailwind CSS v4** (styling via `@theme inline`; no config file)
- **Framer Motion v12** (animations, viewport reveals, 3D parallax)
- **Lucide React** (icons)
- **Kanit** (Google Font)
- **ESLint v10** (flat config)

## Getting Started

```bash
npm install       # install dependencies
npm run dev       # start dev server (localhost:5173)
npm run build     # production build to dist/
npm run preview   # serve built dist/ locally to verify
npm run lint      # ESLint check (flat config)
npm run typecheck # tsc --noEmit (app + api + configs)
npm test          # Vitest unit tests
npx playwright test # Playwright e2e
```

## Project Structure

```
portfolio-app/
  public/
    video/intro.mp4   # hero background video
    audio/             # PAM tour audio files
  src/
    components/        # React components (Navbar, HeroSection, ...)
    styles/
      animations.css   # global keyframes
    App.tsx            # root component
    main.tsx           # entrypoint
    index.css          # Tailwind directives + theme variables
  index.html
  vite.config.ts
  eslint.config.js
api/
  contact.ts           # secure Vercel Function proxying Formspree (server-only FORMSPREE_FORM_ID)
```

## Deployment

Build output goes to `dist/`. Deploy to **Vercel**: the static SPA is served from `dist/` (SPA rewrite excluding `/api/`, security headers, immutable asset cache in `vercel.json`) and the contact form posts to a secure Vercel Function at `/api/contact`, which forwards to Formspree server-side.

Set `FORMSPREE_FORM_ID` in the Vercel project environment (server-only; **do not** prefix with `VITE_`). See `.env.example`. The frontend bundle no longer contains the Formspree form id. `npm run dev` (Vite only) does not serve `/api/contact`; use `vercel dev` for full local testing of the form. A plain `vite preview` serves only the static `dist/`.
