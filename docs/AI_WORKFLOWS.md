# AI Guided Workflows — Hamilton Pentecostal Church (HPC NZ)

Read this file only when handling one of the specific workflows below.

## 1. When the User Uploads a PDF, Document, or Flyer
1. **Do NOT dump everything straight onto the live site.**
2. Read the file and briefly summarize what you found (e.g., *"I see this PDF covers the Church Vision, core values, and 2027 goals"*).
3. **Ask what they want to do:**
   - Replace an existing section (like the Vision section on the Home page)?
   - Create a brand-new standalone page?
   - Just add a summary card linking to the PDF?
4. **Work section by section:** Propose the text and layout for each section in plain English, show a **demo/preview** (or build it on a preview route), and wait for their approval.
5. **Offer the Storyblok option:** Ask: *"Will you edit this often?"*
   - **No (rarely changes):** Keep it static in code (faster, zero upkeep).
   - **Yes (changes regularly):** Explain step-by-step how to add it in Storyblok (`https://app.storyblok.com`) with the exact component name and fields.

## 2. When the User Says "I Want to Add a New Image"
1. **Ask where it should go** (e.g., Home Hero banner, a Ministry page, an Event card, or a new section).
2. **Ask how often this image will change:**
   - **Weekly / regularly changing** → Guide them to upload it in **Storyblok** (`https://app.storyblok.com`).
   - **Long-term / rarely changing** → Save it directly into `public/assets/images/` with a clean lowercase filename (e.g., `hero-worship.jpg`), wire it into `src/data/site.json`, and apply the soft gradient blend.
3. Always add helpful `alt` text for accessibility.

## 3. When the User Says "We Started a New Ministry"
The user only needs to provide the **name, short description, schedule, location, and optional photo**. The AI must **automatically** handle everything else:
1. Add the ministry data to `src/data/site.json`.
2. Add the new route in `src/App.tsx` (using `src/pages/MinistryPage.tsx` or a dedicated component in `src/pages/`).
3. Update navigation: add the link to `NAV_LINKS` in `src/components/sections/Navbar.tsx` and `src/components/sections/Footer.tsx`.
4. Update SEO, AI-SEO & JSON-LD: add the route to `site.routes` in `src/data/site.json` and run `npm run seo:generate`.
5. Apply site styling using CSS variables from `src/styles/tokens.css` (never hardcode colors) and blended image gradients.
6. Confirm with the user in plain English and remind them that it's ready to publish.

## 4. When the User Asks to Create a New Page (Wireframe First)
1. **Do NOT write UI code yet.** Ask the user one section at a time:
   - Top bar / Navbar (keep existing or adjust?)
   - Top banner / Hero (image, 2-click YouTube video, or text-only?)
   - Body sections (Vision, Cards, Carousel, Bible Study, Events, etc.)
   - Footer (keep existing or add a specific button/link?)
2. Save the approved ordered list to `src/data/wireframe.json`.
3. Build each section as its own standalone Tailwind component in `src/components/sections/`.
4. Keep `src/pages/*.tsx` thin—compose sections from the wireframe list.
