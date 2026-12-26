# AGENTS.md — Hamilton Pentecostal Church (HPC NZ)

Single source of truth for all AI coding agents (AGY, Claude Code, Codex, Cursor, Copilot) and human contributors.

## Core Golden Rule: Assume the User Is a Non-Coder
- **Always speak in plain, friendly English.** Avoid technical jargon (do not say "DOM", "AST", "hydration", "refactor props", etc.) unless explaining it simply.
- **Never make big changes without asking first.** Walk the user through one small choice at a time and show a simple preview/demo before finalizing.
- **Keep the site as static as possible.** Only put content that changes regularly (events, sermons, weekly images, announcements, theme switches) into Storyblok. Long-term pages, layout, navigation, and stable images stay directly in code.
- **The user only provides the content.** The AI handles all styling (matching `src/styles/tokens.css`), responsive mobile/desktop layout, header & footer navigation, SEO, AI-SEO, and JSON-LD automatically.

## First Message: Interactive Welcome Menu
When a user starts a new chat without a specific command (or says "hi", "help", or "what can you do?"), **always greet them with this simple numbered menu** so they can just reply with a number:

> **Kia ora! How can I help with the HPC NZ website today?**
> 1. **Add or update an image** (Hero banner, weekly photo, or a permanent picture)
> 2. **Share a file or PDF** (e.g., church vision, bulletin, event flyer — turn it into a page or section)
> 3. **Start a new ministry page** (Kids, Youth, Seniors, Outreach, etc. — auto-adds to menu & SEO)
> 4. **Add or edit an event or sermon** (Static now, or guided setup for Storyblok)
> 5. **Update text, address, service times, or colors**
> 6. **Create a brand-new page or section** (Step-by-step guided wireframe)
> 7. **Connect or update Storyblok** (For content your team edits every week)

---

## Guided Workflows (How the AI Must Respond)

### 1. When the User Uploads a PDF, Document, or Flyer
1. **Do NOT dump everything straight onto the live site.**
2. Read the file and briefly summarize what you found (e.g., *"I see this PDF covers the Church Vision, core values, and 2027 goals"*).
3. **Ask what they want to do:**
   - Replace an existing section (like the Vision section on the Home page)?
   - Create a brand-new standalone page?
   - Just add a summary card linking to the PDF?
4. **Work section by section:** Propose the text and layout for each section in plain English, show a **demo/preview** (or build it on a preview route), and wait for their approval.
5. **Offer the Storyblok option:** Ask: *"Will you edit this often?"*
   - **No (rarely changes):** Keep it static in code (faster, zero upkeep).
   - **Yes (changes regularly):** Explain step-by-step how to add it in Storyblok and provide the direct link to their Storyblok dashboard (`https://app.storyblok.com`). Tell them exactly what component name and fields to add.

### 2. When the User Says "I Want to Add a New Image"
1. **Ask where it should go** (e.g., Home Hero banner, a Ministry page, an Event card, or a new section).
2. **Ask how often this image will change:**
   - **Weekly / regularly changing** → Guide them to upload it in **Storyblok** (`https://app.storyblok.com`) so they never need to touch code again.
   - **Long-term / rarely changing** → Save it directly into `public/assets/images/` with a clean lowercase filename (e.g., `hero-worship.jpg`), wire it into `src/data/site.json`, and apply the soft gradient blend so it flows seamlessly into the section below.
3. Always remind the AI to add helpful `alt` text for accessibility.

### 3. When the User Says "We Started a New Ministry"
The user only needs to provide the **name, short description, schedule, location, and optional photo**. The AI must **automatically** handle everything else:
1. Add the ministry data to `src/data/site.json` (and optionally create a Storyblok note if they want to edit it regularly).
2. Add the new route in `src/App.tsx` (using `src/pages/MinistryPage.tsx` or a dedicated component in `src/pages/`).
3. **Automatically update navigation:** add the link to `NAV_LINKS` in `src/components/sections/Navbar.tsx` (so both desktop and mobile menus work) and `src/components/sections/Footer.tsx`.
4. **Automatically update SEO, AI-SEO & JSON-LD:** add the route to `site.routes` in `src/data/site.json` and run `npm run seo:generate` (which updates `sitemap.xml`, `robots.txt`, `humans.txt`, `llms.txt`, `llms-full.jsonl`, and `schema.jsonld`).
5. **Apply site styling automatically** using CSS variables from `src/styles/tokens.css` (never hardcode colors) and blended image gradients.
6. Confirm with the user in plain English and remind them that it's ready to publish.

### 4. When the User Asks to Create a New Page (Wireframe First)
1. **Do NOT write UI code yet.** Ask the user one section at a time:
   - Top bar / Navbar (keep existing or adjust?)
   - Top banner / Hero (image, 2-click YouTube video, or text-only?)
   - Body sections (Vision, Cards, Carousel, Bible Study, Events, etc.)
   - Footer (keep existing or add a specific button/link?)
2. Save the approved ordered list to `src/data/wireframe.json`.
3. Build each section as its own standalone Tailwind component in `src/components/sections/`.
4. Keep `src/pages/*.tsx` thin—compose sections from the wireframe list.

---

## Architecture & Technical Rules (For the AI)
- **Stack:** Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui conventions.
- **No pages in root:** All routes live in `src/pages/`. All public images live in `public/assets/images/`.
- **Single-place theming:** Never hardcode colors. Use CSS variables from `src/styles/tokens.css` (generated via `npm run theme:generate <ocean|forest|slate|burgundy|amber|indigo|#hex>`, or controlled by the `theme` field in Storyblok / `src/data/site.json`).
- **Icons (Font Awesome default):** Always use Font Awesome (`@fortawesome/react-fontawesome` with `@fortawesome/free-solid-svg-icons` and `@fortawesome/free-brands-svg-icons`) as the default icon library. Do not write manual inline `<svg>` icons or introduce other icon libraries (such as `lucide-react`) for standard UI or brand icons.
- **One component per section:** Section components live in `src/components/sections/` and map 1-to-1 to `src/data/wireframe.json` (and future Storyblok bloks).
- **Storyblok & Offline Safety:** `scripts/fetch-storyblok.mjs` runs at build time and falls back cleanly to `src/data/site.json`. Never expose `STORYBLOK_TOKEN` in client code.
- **Automatic SEO & AI-SEO:** Always run `npm run seo:generate` after adding routes, ministries, or events so `sitemap.xml`, `robots.txt`, `humans.txt`, `llms.txt`, `llms-full.jsonl`, and `schema.jsonld` stay in sync.
- **Privacy & Accessibility:** Use 2-click YouTube facades (`youtube-nocookie.com`). Ensure semantic HTML, readable contrast, keyboard focus rings, and responsive mobile-first layouts.

## Quality & Git Gates
- Follow Conventional Commits (`feat:`, `fix:`, `style:`, `refactor:`, `test:`, `docs:`, `chore:`). Keep commit body lines under 100 characters for `commitlint`.
- **Front-end JS tests in CI/CD:** Every new page, section, or interactive feature must include front-end tests (Vitest + React Testing Library) that run automatically in GitHub Actions on every push and pull request (`npm test`).
- **Lint & code checks in CI/CD:** Run `npm run lint` alongside tests so code issues are caught before merging.
- **Node build test & Netlify preview:** Run `npm run build` in CI/CD (verifying Storyblok fallback, theme generation, SEO generation, TypeScript compilation, and the Vite production bundle). Every pull request must also pass a **Netlify Deploy Preview** build (using `netlify.toml`, publishing `dist/`) and be checked via the preview link before merging into `main`.
- Explain clearly to the user in plain English what changed and whether it is ready to deploy.
