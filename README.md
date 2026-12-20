# Elavarasan P — Portfolio

Personal portfolio of a Lead Frontend Engineer. Live WebGL fluid background that reacts to the cursor, case studies with an interactive pipeline, light and dark themes.

**Stack:** React 19 · TypeScript · Vite · Motion · WebGL (hand-written GLSL shader)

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

- Respects `prefers-reduced-motion` (fluid renders one still frame, text rotation stops)
- Keyboard-navigable case-study dialogs with focus return and Escape to close
- Falls back to a CSS gradient when WebGL is unavailable

## Deploy

Hosted on Vercel. Import this repo at vercel.com/new; Vite is detected automatically.
