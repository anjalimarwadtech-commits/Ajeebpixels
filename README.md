# AjeebPixels

**WEIRD. WONDERFUL. PIXEL-PERFECT.**

A multi-page showcase website for **AjeebPixels** — a colourful universe of cute 3D animations, nursery rhymes, funny cartoon stories, and playful learning adventures for kids and families.

## Pages

- **Home** (`#/`) — Animated pixel universe hero, *Imagination Unboxed* pillars, *Our Content Universe* showcase, social family cards, and mystery teaser banner.
- **Instagram** (`#/instagram`) — `@ajeebpixels` profile header and a 6-card Reels showcase with interactive preview modals linking to Instagram.
- **YouTube** (`#/youtube`) — Featured series showcase (*Nursery Rhymes & Kids' Songs*, *Fun Learning Videos*, *Funny Cartoon Stories & Shorts*) with series preview modals and subscribe notice.
- **Digital Products** (`#/digital-products`) — Mystery Vault grid with interactive teaser cards and upcoming launch announcements.
- **Contact** (`#/contact`) — Direct email contact (`ajeebpixels.official@gmail.com`) with one-click copy and enquiry categories.

## Features

- Hash-based navigation across all 5 pages with dynamic document titles and responsive mobile menu drawer
- Animated floating pixels and twinkling stars background (`prefers-reduced-motion` aware)
- Portal-based preview modals that render above the sticky header and scroll cleanly on all screen sizes
- Scroll-triggered reveal animations for cards and sections
- Local image assets bundled from `public/assets/aistudio/` with fallback containers
- Brand typography using **Fredoka**, **Baloo 2**, and **Nunito** via Google Fonts

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4**
- **Lucide React** icons

## Project Structure

```text
├── public/
│   └── assets/images/         # Optimized WebP artwork and official logo
├── src/
│   ├── components/
│   │   ├── PixelUniverse.tsx  # Animated floating pixels & stars
│   │   ├── PreviewModal.tsx   # Full-overlay scrollable portal modal
│   │   ├── Reveal.tsx         # IntersectionObserver scroll reveal
│   │   ├── SafeImage.tsx      # Image wrapper with fallback UI
│   │   ├── SiteFooter.tsx     # Global footer
│   │   └── SiteHeader.tsx     # Sticky nav bar & mobile drawer
│   ├── data/
│   │   └── ajeebPixelsData.ts # Shared brand data, assets, and content
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── InstagramPage.tsx
│   │   ├── YouTubePage.tsx
│   │   ├── DigitalProductsPage.tsx
│   │   └── ContactPage.tsx
│   ├── App.tsx                # Hash routing & page layout
│   ├── index.css              # Tailwind theme, gradients & animations
│   └── main.tsx               # App entry point
├── index.html
├── metadata.json
└── package.json
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Type-check and build for production:

```bash
npm run lint
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deploy on Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Vercel automatically detects the Vite configuration from `vercel.json` (`npm run build`, output directory `dist`).
4. Click **Deploy** — no environment variables are required.

## Links & Contact

- **Instagram:** [@ajeebpixels](https://www.instagram.com/ajeebpixels/)
- **YouTube:** [@ajeebpixels](https://youtube.com/@ajeebpixels?si=1_dhE8mX0ZlRSsWC)
- **Email:** `ajeebpixels.official@gmail.com`

---

© 2026 AjeebPixels. All rights reserved.
