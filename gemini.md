# Project Context: BAS International School Website

## 🧠 AI Agent Context
This file serves as a persistent context for AI agents working on this project. It outlines the architectural decisions, recent changes, and project structure to ensure continuity.

### 📅 Last Updated: 10 September 2026

## 🏗️ Architecture
- **Framework:** Astro v7.3.2 (Static Site Generation, zero vulnerabilities)
- **Styling:** Tailwind CSS 4.x
- **UI Components:** React 19.x (integrated via `@astrojs/react`)
- **Images:** WebP optimized using ImageMagick (`public/images/photos/`)
- **AI Agent Features:** `/llms.txt`, `/md/` markdown twins, semantic HTML with required forms, and rich Schema.org metadata.
- **Routing:** File-based routing (`src/pages`) + Content Collections (`src/content`)

## ⚙️ Configuration
- **Global Config:** `src/config/config.json` (Site title, metadata, contact info, dynamic year token)
- **Menus:** `src/config/menu.json` (Main navigation & footer links)
- **Social Links:** `src/config/social.json`
- **Content Collections:** `src/content.config.ts` (Defines schemas for active collections)

## 🔄 Recent Changes & Milestones

### 🛡️ Security & Performance (Sept 2026)
- **Zero Vulnerabilities**: Upgraded Astro to v7.3.2, latest sharp, swiper, and official plugins. `npm audit` reports 0 vulnerabilities.
- **Git Index Repair**: Restored clean working directory state.
- **Build Cleanliness**: Tested with `npm run build` — all 12 static pages compile cleanly.

### 🎨 Content & Sitemap Overhaul
- Upgraded the site architecture to match the complete school blueprint:
  - Nursery to Grade 10 CBSE positioning (Affiliation No. 831763 | School Code 47447).
  - Integrated IIT/JEE and NEET Foundation pages (`/programs`).
  - Rural Quota Benefit (RQB) & future-ready AI/coding curriculum.
  - Dedicated pages for Academics, Campus Life & Facilities, Residential School, and Admissions 2026–27.
  - Authentic leadership photos & campus photography converted to WebP.

### 🤖 AI Agent & SEO Readiness
- **Schema Type Coverage**: Expanded JSON-LD with `School`, `WebSite`, `Service` catalogs, `Offer` pricing, `FAQPage`, `OpeningHoursSpecification`, `GeoCoordinates`, and `AggregateRating`.
- **Interactive Tour Scheduler**: Online booking with date and time-slot selection on `/admissions`.
- **Directional Pricing Table**: Transparent fee structure table parseable by LLMs and comparison bots.
- **Discovery**: Added `/llms.txt` and `/md/` twins.
- **Attribution**: Credited `ThinkUnlimited.in` across metadata, creators, and developer tags.

