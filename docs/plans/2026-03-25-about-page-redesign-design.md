# About Page Redesign — Design Document

## Overview
Redesign the Flowdesk "Meist" (About) page using a founder-led narrative approach. The page tells Aigar's personal story as the central thread, supported by metrics, values, proof, and vision sections.

## Design Approach: Founder-Led Narrative
Chosen over "Data-Driven Trust" and "Visual Journey" approaches. The founder story is the strongest differentiator — lean into it with immersive visuals and clean text alternating across sections.

## Section Flow

### 1. Hero (dark gradient)
- Same `colorflow-bg.webp` background as other pages
- Headline: "Ehitatud töökoja omaniku poolt, töökoja omanikele"
- New subtitle: "Flowdesk sündis päris töökoja vajadustest."
- `data-header-theme="dark"`

### 2. Founder Story (split layout)
- Two-column grid using `feature-row` pattern (photo left ~45%, text right)
- Large founder photo placeholder with rounded corners, subtle shadow
- "Lugu" heading + 3 existing story paragraphs
- White background, `data-header-theme="light"`

### 3. Metrics Bar
- Light surface background (`section--surface`)

**Row 1 — Big numbers (horizontal, centered):**
- €50k → €100k — Käive kasv
- 2x — Efektiivsuse kasv
- 0 — Kaotatud tööd

**Row 2 — Impact proof cards (3-column grid):**
- Mehaanikud armastasid seda — Kõik organiseeritud, mitte ühtki paberilipikut
- Järjekorrad lühenesid — Kiirem vastuvõtt ja töö väljastamine
- Kliendid tundsid professionaalsust — Kõik kirjas, mitte midagi ei lähe kaduma

Each card has a subtle icon, lighter styling than the numbers.

### 4. Values / Pillars (4-column card grid)
- White background
- Reuses `.feature-card` pattern from features page
- Each card: icon + bold heading + 1-2 sentence description

Values:
1. **Lihtsus** — Pole vaja IT-osakonda. Kui sa oskad telefoni kasutada, oskad ka Flowdeski.
2. **Praktilisus** — Iga funktsioon on olemas, sest keegi seda päriselt vajas. Mitte ühtegi lisa niisama.
3. **Taskukohasus** — Korrastatud töökoda ei peaks maksma kuuekohalise eelarvega projekti.
4. **Ehitatud töökojast** — Testitud päris klientide, päris remontide ja päris segadusega.

### 5. Proof Section (workshop photo background)
- Full-width with large workshop photo as background (placeholder)
- Dark overlay (~60% opacity) for text readability
- White text: revenue growth story quote
- Link to kauplusrattapood.ee
- `data-header-theme="dark"`

### 6. Vision
- White background, centered text, max-width constrained
- Heading: "Kuhu me liigume"
- 2-3 forward-looking sentences about bringing transformation to every workshop
- `data-header-theme="light"`

### 7. Bottom CTA
- Same pattern as other pages (colorflow-bg.webp)
- "Lase mul näidata, mida Flowdesk su töökoja jaoks teha saab"
- "Broneeri demo" button
- `data-header-theme="dark"`

## Technical Notes
- Reuse existing CSS patterns (feature-row, feature-card, section--surface, cta-band)
- Add new styles for: metrics bar, impact cards, photo-background proof section
- Update translations.json with new/modified keys
- Placeholder images use neutral gray backgrounds with descriptive alt text
- All sections get `data-header-theme` and `reveal` class for consistency

## Copy Language
Estonian copy must match natural spoken tone per existing feedback memory. Not translated marketing speak.
