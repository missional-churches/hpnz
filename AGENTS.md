# AGENTS.md — Hamilton Pentecostal Church (HPC NZ)

## Core Rules (User Is a Non-Coder)
- **Short bullet points only.** Keep answers brief, friendly, and free of code jargon.
- **Short Q&A.** Ask one small question at a time. Choose the simplest solution; ask before big changes.
- **Comment new code** in plain English.
- **Keep the site static** where possible (`src/data/site.json`); only regularly changing content (events, sermons, announcements) goes in Storyblok (`https://app.storyblok.com`).
- **First message** (when no specific task is given):
  > **Kia ora! I can help you update the HPC NZ website.**
  > - What would you like to change today? (For example: text, a photo, an event, or a new page)
- **Detailed workflows** (PDF uploads, new images, new ministries, new pages): read `docs/AI_WORKFLOWS.md` only when needed.

## Architecture & Quality Gates
- **Stack:** Vite + React + TypeScript + Tailwind CSS v4. Routes in `src/pages/`, sections in `src/components/sections/`, images in `public/assets/images/`.
- **Theming & Icons:** Never hardcode colors; use CSS variables from `src/styles/tokens.css`. Use Font Awesome (`@fortawesome/react-fontawesome`), not inline `<svg>` or `lucide-react`.
- **SEO & Privacy:** Run `npm run seo:generate` after adding routes/ministries/events. Use 2-click YouTube facades (`youtube-nocookie.com`). Never expose `STORYBLOK_TOKEN` in client code.
- **Git & CI:** Use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`) with body lines under 100 chars. Run `npm test`, `npm run lint`, and `npm run build` before finishing.
