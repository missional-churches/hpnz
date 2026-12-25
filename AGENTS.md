# AGENTS.md — Hamilton Pentecostal Church (HPC NZ)

Single source of truth for all AI coding agents (AGY, Claude Code, Codex, Cursor, Copilot) and human contributors.

## Architecture & Rules
- **Stack:** Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui conventions.
- **No pages in root:** All routes live in `src/pages/`. All public images live in `public/assets/images/`.
- **Single-place theming:** Never hardcode colors. Use CSS variables from `src/styles/tokens.css` (generated via `npm run theme:generate <ocean|forest|slate|burgundy|amber|indigo|#hex>`).
- **One component per section:** Section components live in `src/components/sections/` and map 1-to-1 to `src/data/wireframe.json` (and future Storyblok bloks).
- **Storyblok & Offline Safety:** `scripts/fetch-storyblok.mjs` runs at build time and falls back cleanly to `src/data/site.json`. Never expose `STORYBLOK_TOKEN` in client code.
- **SEO & AI-SEO:** `scripts/generate-seo.mjs` updates `sitemap.xml`, `robots.txt`, `humans.txt`, `llms.txt`, `llms-full.jsonl`, and `schema.jsonld` from `src/data/site.json`.

## Page Wireframe Workflow
When asked to create a new page:
1. Do NOT write UI code yet. Ask the user section by section (Navbar style, Hero media, body sections, Footer).
2. Save the approved ordered list to `src/data/wireframe.json`.
3. Build each section as its own standalone Tailwind component in `src/components/sections/`.
4. Keep `src/pages/*.tsx` thin—compose sections from the wireframe list.

## Quality & Git Gates
- Follow Conventional Commits (`feat:`, `fix:`, `style:`, `refactor:`, `test:`, `docs:`, `chore:`).
- Run `npm test` and `npm run build` before finishing any change.
- Follow modern web guidance: semantic HTML, accessible contrast, keyboard focus rings, responsive mobile-first layouts.
