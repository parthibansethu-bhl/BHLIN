---
name: new-site
description: Workflow for building a website from scratch from a client text brief, setting up brand colors in global.scss, structuring data in src/data/ first, and building Bootstrap 5 sections.
---

# New Site Skill

This skill defines the standardized workflow for authoring a brand new web application or marketing website from a client creative brief or specification document.

## Workflow Phases

### Phase 1: Brand & Theme Architecture
1. **Define Palette & Typography**:
   - Translate the client brief into core Bootstrap SCSS design tokens.
   - Edit `src/styles/global.scss` to configure:
     - `$primary`: Primary brand color.
     - `$secondary`: Secondary or accent shade.
     - `$font-family-sans-serif`: Primary typography font stack.
     - `$border-radius`: Global component curvature (pills, cards, buttons).
   - Ensure these overrides are placed prior to `@import "bootstrap/scss/bootstrap";`.

### Phase 2: Content-First Data Modeling
1. **JSON Data Schema Creation**:
   - NEVER start by writing HTML or Astro templates.
   - Author all content directly in `src/data/home.json`:
     - `pageTitle`: Meta title for SEO.
     - `hero`: Object with `badge`, `title`, and `subtitle`.
     - `comparisonTable`: Structure with `tableTitle`, `headers`, and `rows`.
   - If the site requires multiple subpages (e.g. 10 to 50+ service or location pages):
     - Model all entries in `src/data/subpages.json` with `slug`, `pageTitle`, `heading`, `description`, and `table`.
2. **Badge & Status Formatting**:
   - Enhance table rows and data items with semantic Bootstrap 5 badges:
     - Success: `<span class="badge bg-success">Active</span>`
     - Primary: `<span class="badge bg-primary">Pro</span>`
     - Warning: `<span class="badge bg-warning text-dark">Beta</span>`

### Phase 3: Bootstrap 5 Layout Composition
1. **Astro Layout & Slots**:
   - Use `src/layouts/MainLayout.astro` for common navbar, footer, metadata, and scripts (Bootstrap bundle, AOS, Lenis).
2. **Page Templates**:
   - In `src/pages/index.astro`, import `home.json` and inject data into Hero, feature cards, and `<EditableTable />`.
   - In `src/pages/[slug].astro`, utilize `getStaticPaths()` over `subpages.json` to generate all static pages automatically.
3. **Component Reusability**:
   - Build any additional section components inside `src/components/`, passing content exclusively via Astro props from JSON.

### Phase 4: Verification & Deliverable Validation
1. **Build & Syntax Verification**:
   - Run `npm run build` to verify clean compilation of all static routes.
2. **Viewport Quality Assurance**:
   - Test at 1440px desktop width and 390px mobile width.
   - Verify smooth scrolling via Lenis and entrance transitions via AOS.
   - Ensure table cards scroll horizontally on narrow viewports without overflowing page boundaries.

