# Khaja Bandanawaz University (KBNU) — Redesigned Website

A complete, production-ready redesign of kbn.university, built with Next.js 14 (App Router),
Tailwind CSS, and three AI-powered features backed by the Anthropic API.

## What's included

- **Full site**: Home, About, Academics (all 9 faculties), Admissions, Research, Student Life, Contact
- **Design system**: a Deccan-heritage palette (teal, gold, parchment) and a signature eight-pointed
  star lattice motif (`components/GeoPattern.js`) referencing the jaali screens at the Dargah of
  Khaja Bandanawaz Gesudaraz — see `tailwind.config.js` for the full token system
- **AI Assistant** (`components/Chatbot.js` + `app/api/chat`) — a floating chat widget grounded in
  the university's real programs, admissions steps, and campus life, using Claude
- **AI Program Recommender** (`components/ProgramRecommender.js` + `app/api/recommend`) — a short
  form that matches a prospective student's interests to real KBNU programs only (never invents ones)
- **AI-assisted search** (`components/SearchModal.js`, ⌘K / Ctrl+K anywhere) — fuzzy search across
  every page and faculty via Fuse.js
- Accessible by default: skip-to-content link, visible focus rings, `prefers-reduced-motion` support
- Mobile-first responsive layout with a mega-menu on desktop and a slide-out drawer on mobile

Every fact used on the site (founding year, faculties, programs, address, contact details) was
pulled from the live kbn.university site and public listings — see `lib/siteData.js`, which is the
single source of truth for content, the chatbot's system prompt, and the search index.

## Run it locally

```bash
npm install
cp .env.example .env.local   # add your ANTHROPIC_API_KEY (optional, see below)
npm run dev
```

Visit http://localhost:3000.

## AI features and the API key

The site works with **zero configuration** — if `ANTHROPIC_API_KEY` isn't set, the chatbot and
program recommender automatically fall back to rule-based responses grounded in the same real
university data, so the site is never broken or empty for a visitor.

To turn on the full Claude-powered assistant:

1. Get a key from https://console.anthropic.com/
2. Add it to `.env.local`:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```
3. Restart the dev server (or redeploy).

Both `app/api/chat/route.js` and `app/api/recommend/route.js` run server-side only — the key is
never exposed to the browser.

## Deploying

**Vercel (recommended, zero-config for Next.js):**
1. Push this folder to a GitHub repo
2. Import it at https://vercel.com/new
3. Add the `ANTHROPIC_API_KEY` environment variable in Project Settings → Environment Variables
4. Deploy — Vercel builds and hosts it automatically, including the `/api/*` routes

**Any Node host (Render, Railway, a VPS, etc.):**
```bash
npm install
npm run build
npm start   # serves on port 3000 by default
```
Set `ANTHROPIC_API_KEY` as an environment variable on the host before starting.

## Editing content

Almost everything — university name, stats, faculties & programs, research areas, student-life
items, admissions steps, and the search index — lives in `lib/siteData.js`. Edit that one file to
update copy across the whole site, the chatbot's knowledge, and the recommender's program catalog
at once.

## Project structure

```
app/
  page.js              Home
  about/page.js
  academics/page.js    All 9 faculties, deep-linkable (#slug)
  admissions/page.js
  research/page.js
  student-life/page.js
  contact/page.js
  api/chat/route.js       Claude-powered assistant
  api/recommend/route.js  Claude-powered program matcher
  layout.js, globals.css
components/
  Navbar.js, Footer.js, PageHero.js, GeoPattern.js
  Chatbot.js, ProgramRecommender.js, SearchModal.js, ContactForm.js
lib/
  siteData.js  — single source of truth for all content
```

## Notes for the client handoff

- Replace the Google Maps embed query in `app/contact/page.js` with the exact campus pin if you
  have the precise coordinates.
- The contact form currently opens the visitor's email client (`mailto:`) — swap in a real form
  backend (e.g. Resend, Formspree, or a database) when ready to go live.
- Add real photography (campus, students, faculty) via `next/image` — the design currently relies
  on typography, color and the lattice motif rather than stock photos, but it's built to take
  images cleanly wherever you add them.
