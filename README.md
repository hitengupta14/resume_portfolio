# Hiten Gupta: portfolio

Single-page portfolio built with React, TypeScript, Vite and Tailwind CSS. The page is prerendered at build time, so its content is readable before JavaScript loads.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # typecheck, bundle and prerender into dist/
npm run preview    # serve the production build
```

## Change the content

Work history, projects, skills, timeline and links are all in `src/data.ts`. The hero introduction and the About text are in `src/components/Hero.tsx` and `src/components/About.tsx`. If your name, employer or links change, also update the metadata in `index.html`.

Each item is tagged with one of five layers (interface, services, data, cloud, agents). A layer keeps the same colour everywhere; the colours are set at the top of `src/index.css`, for both themes.

Project screenshots are 1600x1000 WebP files, each with an 800-wide copy, in `src/assets/projects/`.

## Deploy

On Vercel, use build command `npm run build` and output directory `dist`. Canonical and social preview URLs use the Vercel production domain automatically. On any other host, set it at build time:

```bash
SITE_URL=https://example.com npm run build
```

The typeface is Mona Sans, self-hosted under the licence in `src/assets/fonts/LICENSE`.
