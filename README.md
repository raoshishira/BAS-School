<h1 align=center>BAS International School Website</h1>
<p align=center>Developed by <a href="https://thinkunlimited.in">Think Unlimited</a> using Astro, React, and Tailwind CSS</p>

<p align=center>
  <img src="https://img.shields.io/static/v1?label=ASTRO&message=7.x&color=orange&logo=astro" />
  <img src="https://img.shields.io/static/v1?label=Tailwind&message=4.x&color=blue&logo=tailwindcss" />
  <img src="https://img.shields.io/static/v1?label=React&message=19.x&color=blue&logo=react" />
  <img src="https://img.shields.io/static/v1?label=Vulnerabilities&message=0&color=brightgreen" />
</p>

## 📖 Project Overview

This is the official website for **BAS International School** (Muddebihal, Vijayapura, Karnataka). Affiliated to CBSE, New Delhi (Affiliation No. 831763, School Code 47447). The platform offers a complete, future-ready admissions and trust-building platform supporting day-scholar and residential boarding options.

## 📌 Key Features

- **🚀 Modern & High Performance:** Built on **Astro v5** with zero vulnerabilities (`npm audit` clean).
- **🎥 Immersive Hero Video:** Integrated silent autoplay hero video with responsive fallback.
- **🔍 SEO & AI Agent Ready:** 
  - Comprehensive meta tags (Title, Description, OG, Twitter).
  - **Schema.org Graph:** Rich JSON-LD with `School`, `WebSite`, `Service` catalogs (IIT-JEE, NEET, RQB, Tours), `Offer` pricing, `FAQPage`, `OpeningHoursSpecification`, `GeoCoordinates`, and `AggregateRating`.
  - **AI Agent Discovery:** Public `/llms.txt` and markdown twins in `/md/` for token-efficient agent ingestion.
  - **Interactive Tour Scheduler:** Online booking with date and time-slot selection.
- **🎨 Modern Design & Mobile-First:**
  - Pure Tailwind CSS responsive layouts (zero horizontal overflow or side-scroll bugs).
  - Clean client-side categorised gallery with smooth horizontal filter pills.
  - High-res photoshoot assets compressed into optimized `.webp` with automatic EXIF orientation preservation.
- **📱 Floating WhatsApp Engagement:** Constrained and aligned to the layout container for smooth parent inquiry access without covering content.
- **📅 Dynamic Copyright:** Auto-updates copyright year in the footer dynamically.

## 📂 Site Structure & Pages

- **🏠 Home:** (`/`) - Responsive hero video banner, admissions 2027–28 announcement, "Why BAS", educational philosophy tabs, campus showcase, and testimonials.
- **👤 About Us:** (`/about`) - School background, vision & mission, leadership team (Founder, VP, MDs, Ambassador) with clean portrait cards, and Principal's message.
- **🎓 Academics:** (`/academics`) - Early Years / Nursery, Primary, Middle, Secondary, CBSE curriculum delivery, and English communication skills.
- **🚀 Programs:** (`/programs`) - Integrated IIT/JEE Foundation, Integrated NEET Foundation, RQB (Rural Quota Benefit), and Future-Ready AI & Coding.
- **🏟️ Campus Life:** (`/campus-life`) - Smart classrooms, science & coding laboratories, library, sports, karate, skating rink, swimming, and yoga with real campus moments showcase.
- **🏡 Residential School:** (`/residential`) - Boarding facilities, hostel care, safety & security, and detailed student daily routine schedule.
- **📝 Admissions 2027–28:** (`/admissions`) - 6-step admission guide, tour booking scheduler, and admissions FAQs.
- **💼 Careers:** (`/careers`) - Recruitment 2027–28 application form for teaching, hostel warden, ICT, PE, and support staff positions.
- **📸 Gallery:** (`/gallery`) - Categorised event-based gallery with pill filtering (Annual Day, Independence Day, Kannadarajyotsava, Sarswathi Pooje).
- **📜 Mandatory Disclosures:** (`/mandatory-disclosures`) - CBSE mandatory compliance certificates and governance documents.
- **📞 Contact Us:** (`/contact`) - Interactive inquiry form, phone lines (`+91 9035 054 453 / 54`), location details, and email.

## 🛠️ Tech Stack

- **Framework:** [Astro](https://astro.build/) (v5.x)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) (v4.x)
- **Components:** [React](https://reactjs.org/) (v19.x)
- **Images:** WebP optimized via Sharp / Node with EXIF auto-rotation
- **Package Manager:** NPM

## 🚀 Getting Started

### Prerequisites

- Node.js (v20+ LTS recommended)
- NPM

### Installation & Run

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## 📝 Attribution & License

Developed and Maintained by [Think Unlimited](https://thinkunlimited.in). All rights reserved.
