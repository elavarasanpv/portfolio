# Elavarasan P — Portfolio

Personal portfolio of a Lead Frontend Engineer. Sketchbook theme: the cursor is a pencil that draws across the page, borders are hand-inked with SVG filters, strokes draw themselves as you scroll, and case studies include an interactive pipeline. Paper and blackboard themes.

**Stack:** React 19 · TypeScript · Vite · Motion · SVG filters · Canvas 2D

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # type-checks, then builds to dist/
```

## Edit content

All text lives in [`src/data.ts`](src/data.ts): profile links, projects and case studies, experience and skills. Replace `public/Elavarasan_P_Lead_Frontend.pdf` to update the résumé.

## Accessibility

- Respects `prefers-reduced-motion` (pencil trail and text rotation turn off)
- Keyboard-navigable case-study dialogs with focus return and Escape to close

## Deploy

Live at https://elavarasanp.netlify.app — hosted on Netlify. Build settings live in `netlify.toml`; every push to `main` redeploys.
