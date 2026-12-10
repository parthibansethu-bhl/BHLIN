---
name: clone-site
description: Workflow for inspecting a reference URL/screenshot, extracting theme tokens into global.scss, building Bootstrap 5 components, and extracting all text/tables into src/data/.
---

# Clone Site Skill

This skill defines the standardized end-to-end workflow for cloning, adapting, or migrating any external reference website or screenshot into this Tier-1 Astro + Bootstrap 5 SCSS boilerplate.

## Workflow Phases

### Phase 1: Reference Inspection & Token Extraction
1. **Visual & Structural Analysis**:
   - Inspect the reference URL, DOM structure, or screenshots.
   - Extract key brand colors (Primary, Secondary, Accent, Neutral darks, Neutral lights).
   - Identify font families, font sizes, heading weights, and border-radius conventions.
2. **SCSS Token Overrides**:
   - Open `src/styles/global.scss`.
   - Update SCSS variable overrides **BEFORE** the `@import "bootstrap/scss/bootstrap";` line:
     ```scss
     $primary: #brandPrimaryColor;
     $secondary: #brandSecondaryColor;
     $font-family-sans-serif: 'YourBrandFont', system-ui, sans-serif;
     $border-radius: 0.5rem; // or brand radius
     ```

### Phase 2: Data Extraction (Strict Separation)
1. **Content Extraction**:
   - Extract all headlines, badges, body copy, and CTA text from the reference site.
   - For single landing/home pages, populate or structure `src/data/home.json`.
   - For multi-page or deep-link sites, populate `src/data/subpages.json` with entries containing `slug`, `pageTitle`, `heading`, `description`, and `table`.
2. **Table & Matrix Extraction**:
   - If the reference page has feature comparisons, price matrices, or specification tables, convert them into `tableTitle`, `headers`, and `rows` format in the respective JSON file.
   - Format cell badges using Bootstrap 5 badge classes (e.g. `<span class="badge bg-success">Supported</span>`).

### Phase 3: Bootstrap 5 Component Assembly
1. **Section Composition**:
   - Assemble sections in `src/pages/*.astro` using standard Bootstrap 5 container, grid (`row`, `col-*`), and flex utilities.
   - Never hardcode strings: read props or map over data imported from `src/data/*.json`.
2. **Data-Driven Tables**:
   - Use `<EditableTable tableTitle={data.tableTitle} headers={data.headers} rows={data.rows} />`.
3. **Animations**:
   - Apply AOS animations using `data-aos="fade-up"`, `data-aos-delay="100"`, etc., for interactive polish.

### Phase 4: Quality & Responsive Verification
1. **Responsive Testing**:
   - Verify desktop layout at 1440px width.
   - Verify mobile layout at 390px width (check mobile hamburger menu, text wrapping, table horizontal scrolling).
2. **Error Check**:
   - Ensure zero build errors with `npm run build`.
   - Verify zero console errors and zero layout shifts.

