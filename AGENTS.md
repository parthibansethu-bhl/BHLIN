# Tier-1 Master Website Architecture & Agent Directives

Welcome to the Tier-1 Master Website Boilerplate. All autonomous agents, LLM assistants, and human engineers operating in this repository must strictly adhere to the rules outlined below.

---

## 1. Architectural & Styling Rules (Strict Bootstrap 5 SCSS)
- **Always use Astro + Bootstrap 5 SCSS**:
  - Global variables, theme tokens, typography, and breakpoints must be customized in `src/styles/global.scss` before `@import "bootstrap/scss/bootstrap";`.
  - Use Bootstrap utility classes (`container`, `row`, `col-*`, `d-flex`, `py-*`, `bg-*`, `badge`, `btn`, etc.) and Bootstrap components.
- **NEVER use Tailwind CSS**: Tailwind is strictly forbidden in this codebase.
- **NEVER use inline styles**: Do not inject `style="..."` attributes in HTML/Astro tags. All custom aesthetics must stem from Bootstrap 5 utility classes or SCSS tokens in `src/styles/global.scss`.

---

## 2. Content Separation & Data-Driven Rules
- **Never hardcode titles, copy, or table content in `.astro` files**:
  - Templates (`src/pages/*.astro`, `src/components/*.astro`, `src/layouts/*.astro`) are strictly presentation layers.
  - All copy, headers, badges, metadata, and table structures MUST reside in `src/data/*.json`.
- **When asked to edit titles, text, or tables**:
  - **ONLY edit `src/data/*.json`** (e.g. `src/data/home.json`, `src/data/subpages.json`).
  - Do not modify `.astro` files simply to change text, headlines, pricing, table cells, or descriptions.

---

## 3. Dynamic Scaling & Multi-Page Routing (30+ Pages)
- **Use `src/data/subpages.json` + `src/pages/[slug].astro`**:
  - For scaling out 30+ inner pages (services, landing pages, location pages, directory listings), add entry objects to `src/data/subpages.json`.
  - The static route generator `src/pages/[slug].astro` will automatically produce all static HTML pages at build-time with zero extra template files.
  - Every subpage entry in `subpages.json` must follow the schema:
    ```json
    {
      "slug": "unique-slug",
      "pageTitle": "SEO Title",
      "heading": "H1 Heading",
      "description": "Meta and hero description",
      "table": {
        "tableTitle": "Table Section Title",
        "headers": ["Col 1", "Col 2", "Col 3"],
        "rows": [
          ["Cell 1", "Cell 2", "<span class=\"badge bg-success\">Badge</span>"]
        ]
      }
    }
    ```

---

## 4. Components & Reusability
- **Data-Driven Tables (`src/components/EditableTable.astro`)**:
  - Renders responsive, striped, hoverable Bootstrap 5 tables.
  - Cell values use `set:html` to support embedded Bootstrap badges, icons, and status indicators.
- **Interactive Layer**:
  - Lenis smooth scrolling and AOS (Animate on Scroll) are initialized globally in `src/layouts/MainLayout.astro`.

---

## 5. Visual Quality & Multi-Viewport Verification
- **Integrated Browser Verification**:
  - Always verify layout rendering and responsive behavior across standard viewports:
    - **Desktop**: 1440px wide (check navbar, wide tables, container spacing).
    - **Mobile**: 390px wide (check collapsed navbar toggler, table horizontal scroll responsiveness, font scaling).
  - Ensure zero layout shift (CLS: 0.0) and zero console errors.

