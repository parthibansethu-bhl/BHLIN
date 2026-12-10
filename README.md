# Blue Hill Lotus Holistic Wellness Village (`bluehilllotus.in`)

Official static web application for **Blue Hill Lotus Holistic Wellness Village** (`https://www.bluehilllotus.in/`), located in the Sirumalai Hills, Dindigul, Tamil Nadu, India. Built with **Astro**, **Bootstrap 5 SCSS**, **Lenis**, and **AOS**, this dedicated wellness portal showcases Sirumalai's natural environment, Ayurveda, Tamil Siddha medical heritage, Yoga & Meditation, Naturopathy, Panchakarma, Saatvik nutrition, and holistic wellness programmes.

> **Companion Hospitality Portal:** General accommodations, cottage tariffs, and resort hospitality information reside separately on [bluehilllotus.com](https://www.bluehilllotus.com/).

---

## Key Features

- **48 Static Routes (Zero Client-Side Routing Overhead):** Pre-rendered static pages covering the homepage, 46 structured wellness subpages via `[slug].astro`, `/contact`, and dynamic `/sitemap.xml`.
- **Strict Content & Presentation Separation:** All text, navigation menus, therapy specifications, 13-field package details, FAQs, and contact channels live in structured `src/data/*.json` files.
- **Bootstrap 5 SCSS Design System:** Custom Palette A (*Forest & Ivory*) with Muted Antique Gold tokens defined in `src/styles/global.scss` before importing Bootstrap 5 SCSS—no Tailwind CSS and no inline `style="..."` attributes.
- **Responsive AVIF & WebP Media Pipeline:** `ResponsivePicture.astro` delivers compressed `640w` and `1200w`/`1600w` AVIF and WebP images from `public/images/opt/`.
- **SEO, AEO & Entity Structured Data:** Unique page titles, meta descriptions, canonical URLs, Open Graph tags, `robots.txt`, `llms.txt`, and JSON-LD `@graph` (`Organization`, `LocalBusiness`, `WebSite`, `WebPage`, `BreadcrumbList`, `Service`, and `FAQPage`).
- **Interactive Enquiry Flow:** Client-side validated `EnquiryForm.astro` supporting WhatsApp and email wellness consultation enquiries.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Astro](https://astro.build/) (`^7.4.7`, Static Site Generation) |
| UI & Grid | [Bootstrap 5](https://getbootstrap.com/) (`^5.3.8`) + `@popperjs/core` (`^2.11.8`) |
| Styling | Sass / SCSS (`^1.108.1`) |
| Smooth Scroll & Motion | [Lenis](https://lenis.darkroom.engineering/) (`^1.3.27`) & [AOS](https://michalsnik.github.io/aos/) (`^2.3.4`) |
| Runtime | Node.js (ESM) |

---

## Project Structure

```text
├── .agents/
│   └── skills/                   # Local workflow skills (clone-site, new-site)
├── public/
│   ├── images/opt/               # Optimized responsive AVIF & WebP assets + logo
│   ├── favicon.svg               # Fallback vector icon
│   ├── llms.txt                  # AI search entity summary
│   └── robots.txt                # Crawler directives & sitemap reference
├── src/
│   ├── components/
│   │   ├── EditableTable.astro   # Responsive Bootstrap 5 specification tables
│   │   ├── EnquiryForm.astro     # Validated WhatsApp / Email consultation form
│   │   └── ResponsivePicture.astro # AVIF/WebP <picture> srcset renderer
│   ├── data/
│   │   ├── contact.json          # Enquiry form options, desks, transit hubs
│   │   ├── home.json             # Homepage sections & 10-question AEO FAQ
│   │   ├── site.json             # Brand metadata, 10-item nav, verified contacts
│   │   └── subpages.json         # 46 dynamic subpages (Sirumalai, therapies, packages)
│   ├── layouts/
│   │   └── MainLayout.astro      # Global shell, navigation, footer, JSON-LD, Lenis/AOS
│   ├── pages/
│   │   ├── index.astro           # Homepage
│   │   ├── [slug].astro          # Static route generator for subpages.json
│   │   ├── contact.astro         # Contact & consultation enquiry page
│   │   └── sitemap.xml.ts        # Dynamic XML sitemap endpoint
│   └── styles/
│       └── global.scss           # Palette A SCSS overrides & Bootstrap 5 import
├── AGENTS.md                     # Architectural rules & coding directives
├── astro.config.mjs              # Astro & Vite SCSS configuration
└── package.json                  # Scripts and dependencies
```

---

## Prerequisites

- **Node.js** `v18.17+` or `v20+` / `v22+` (tested on Node `v24.21.0`)
- **npm** `v9+`
- **Git**

---

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/parthibansethu-bhl/BHLIN.git
   cd BHLIN
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables (optional):**
   Create a `.env` file in the project root if needed:
   ```env
   ASTRO_TELEMETRY_DISABLED=1
   ```

---

## Usage & Run Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the local Astro development server at `http://localhost:4321` |
| `npm run build` | Build all static HTML routes, assets, and `/sitemap.xml` into `dist/` |
| `npm run preview` | Serve the compiled `dist/` build locally for production verification |

---

## Content Updates

- **Navigation, contacts, and Google Maps URL:** Update `src/data/site.json`.
- **Homepage sections & AEO FAQs:** Update `src/data/home.json`.
- **Enquiry form options & travel table:** Update `src/data/contact.json`.
- **Wellness discipline, therapy, and package pages:** Update `src/data/subpages.json`.

---

## Author & License

- **Organization:** Blue Hill Lotus Holistic Wellness Village — Sirumalai Hills, Dindigul, Tamil Nadu, India
- **Website:** `https://www.bluehilllotus.in/`
- **License:** ISC (see `package.json`)
