# Features Page Redesign — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers-extended-cc:executing-plans to implement this plan task-by-task.

**Goal:** Redesign the features page from 7 dense text-heavy sections to 4 spotlight features + 3 compact cards, cutting ~70% of text.

**Architecture:** Remove sticky subnav, replace 7 identical feature sections with 4 alternating spotlight sections (headline + one sentence + visual) and a single 3-column card grid for remaining features. Update translations for both ET and EN.

**Tech Stack:** HTML, CSS, i18n via data-i18n attributes + translations.json

---

### Task 1: Remove sticky subnav from HTML

**Files:**
- Modify: `features.html:82-92`

**Step 1: Delete the sticky subnav section**

Remove this entire block from `features.html`:

```html
<!-- Sticky Sub-Nav -->
<nav class="features-subnav" aria-label="Feature sections">
  <div class="container">
    <a href="#tickets" data-i18n="pages.features.nav.tickets">Töölehed</a>
    <a href="#receipts" data-i18n="pages.features.nav.receipts">Arved</a>
    <a href="#inventory" data-i18n="pages.features.nav.inventory">Ladu</a>
    <a href="#bookings" data-i18n="pages.features.nav.bookings">Broneeringud</a>
    <a href="#customers" data-i18n="pages.features.nav.customers">Kliendid</a>
    <a href="#team" data-i18n="pages.features.nav.team">Tiim</a>
    <a href="#analytics" data-i18n="pages.features.nav.analytics">Analüütika</a>
  </div>
</nav>
```

**Step 2: Remove scroll-padding override for features page**

In `styles.css:57-59`, remove:

```css
body[data-page="features"] {
  scroll-padding-top: 140px;
}
```

**Step 3: Verify page loads without subnav**

Open `features.html` in browser. Subnav should be gone, hero should flow directly into first feature section.

---

### Task 2: Restructure spotlight feature sections in HTML

**Files:**
- Modify: `features.html:94-246`

Replace all 7 feature sections (tickets through analytics) with these 4 spotlight sections followed by a compact grid.

**Step 1: Replace sections 1-7 with 4 spotlight sections + 1 grid section**

Replace everything from `<!-- Section 1: Tickets -->` through the end of `<!-- Section 7: Analytics -->` (lines 94-246) with:

```html
<!-- Spotlight 1: Tickets — text left, image right -->
<section id="tickets" class="section reveal" data-header-theme="light">
  <div class="container">
    <div class="feature-row">
      <div class="feature-text">
        <h3 data-i18n="pages.features.tickets.title">Iga töö jälgitud</h3>
        <p data-i18n="pages.features.tickets.text">Loo töölehed sekunditega, lohista kanban-tahvlil vastavalt edenemisele.</p>
      </div>
      <div class="feature-media">
        <img src="./assets/worksh.svg" alt="Kanban board" loading="lazy" />
      </div>
    </div>
  </div>
</section>

<!-- Spotlight 2: Customers — image left, text right -->
<section id="customers" class="section section--surface reveal" data-header-theme="light">
  <div class="container">
    <div class="feature-row feature-row--reverse">
      <div class="feature-text">
        <h3 data-i18n="pages.features.customers.title">Tunne oma kliente</h3>
        <p data-i18n="pages.features.customers.text">Täielik teenuste ajalugu, kliendiportaal ja automaatsed kaardid — vähem kõnesid sulle.</p>
      </div>
      <div class="feature-media">
        <img src="./assets/dashb.svg" alt="Customer management" loading="lazy" />
      </div>
    </div>
  </div>
</section>

<!-- Spotlight 3: Analytics — text left, image right -->
<section id="analytics" class="section reveal" data-header-theme="light">
  <div class="container">
    <div class="feature-row">
      <div class="feature-text">
        <h3 data-i18n="pages.features.analytics.title">Numbrid, mis otsustavad</h3>
        <p data-i18n="pages.features.analytics.text">Käive, tulemuslikkus ja prognoosid — päeva, nädala või kuu kaupa.</p>
      </div>
      <div class="feature-media">
        <img src="./assets/analyyt.svg" alt="Analytics dashboard" loading="lazy" />
      </div>
    </div>
  </div>
</section>

<!-- Spotlight 4: Invoicing — image left, text right -->
<section id="receipts" class="section section--surface reveal" data-header-theme="light">
  <div class="container">
    <div class="feature-row feature-row--reverse">
      <div class="feature-text">
        <h3 data-i18n="pages.features.receipts.title">Arved klikkidega</h3>
        <p data-i18n="pages.features.receipts.text">Koosta arved kataloogist, prindi või saada SMS — valmis.</p>
      </div>
      <div class="feature-media">
        <img src="./assets/ladu.svg" alt="Receipts and invoices" loading="lazy" />
      </div>
    </div>
  </div>
</section>

<!-- Compact Feature Grid: Inventory, Bookings, Team -->
<section class="section reveal" data-header-theme="light">
  <div class="container">
    <div class="feature-grid">
      <div class="feature-card">
        <img src="./assets/box-icon.svg" alt="" class="feature-card-icon" />
        <h4 data-i18n="pages.features.inventory.title">Ladu</h4>
        <p data-i18n="pages.features.inventory.text">Laoseis uueneb automaatselt, hoiatused kui midagi otsa saab.</p>
      </div>
      <div class="feature-card">
        <img src="./assets/checkb.svg" alt="" class="feature-card-icon" />
        <h4 data-i18n="pages.features.bookings.title">Broneeringud</h4>
        <p data-i18n="pages.features.bookings.text">Planeeri ajad, muuda broneering tööleheks ühe klikiga.</p>
      </div>
      <div class="feature-card">
        <img src="./assets/gear.svg" alt="" class="feature-card-icon" />
        <h4 data-i18n="pages.features.team.title">Tiim</h4>
        <p data-i18n="pages.features.team.text">Rollid, vahetused ja tulemuslikkus — igaüks näeb seda, mida peab.</p>
      </div>
    </div>
  </div>
</section>
```

**Step 2: Verify HTML structure**

Open `features.html` — should show 4 alternating spotlight sections followed by a 3-card grid (grid won't be styled yet).

---

### Task 3: Update translations.json with new shorter copy

**Files:**
- Modify: `assets/translations.json`

**Step 1: Update Estonian (et) feature translations**

Replace these keys with shorter versions:

```json
"pages.features.tickets.title": "Iga töö jälgitud",
"pages.features.tickets.text": "Loo töölehed sekunditega, lohista kanban-tahvlil vastavalt edenemisele.",
"pages.features.customers.title": "Tunne oma kliente",
"pages.features.customers.text": "Täielik teenuste ajalugu, kliendiportaal ja automaatsed kaardid — vähem kõnesid sulle.",
"pages.features.analytics.title": "Numbrid, mis otsustavad",
"pages.features.analytics.text": "Käive, tulemuslikkus ja prognoosid — päeva, nädala või kuu kaupa.",
"pages.features.receipts.title": "Arved klikkidega",
"pages.features.receipts.text": "Koosta arved kataloogist, prindi või saada SMS — valmis.",
"pages.features.inventory.title": "Ladu",
"pages.features.inventory.text": "Laoseis uueneb automaatselt, hoiatused kui midagi otsa saab.",
"pages.features.bookings.title": "Broneeringud",
"pages.features.bookings.text": "Planeeri ajad, muuda broneering tööleheks ühe klikiga.",
"pages.features.team.title": "Tiim",
"pages.features.team.text": "Rollid, vahetused ja tulemuslikkus — igaüks näeb seda, mida peab."
```

**Step 2: Update English (en) feature translations**

Replace these keys with shorter versions:

```json
"pages.features.tickets.title": "Every job tracked",
"pages.features.tickets.text": "Create tickets in seconds, drag them across your kanban board as work progresses.",
"pages.features.customers.title": "Know your customers",
"pages.features.customers.text": "Full service history, client portal, and automatic records — fewer phone calls for you.",
"pages.features.analytics.title": "Numbers that decide",
"pages.features.analytics.text": "Revenue, performance, and forecasts — by day, week, or month.",
"pages.features.receipts.title": "Receipts in clicks",
"pages.features.receipts.text": "Build invoices from your catalog, print or send SMS — done.",
"pages.features.inventory.title": "Inventory",
"pages.features.inventory.text": "Stock updates automatically, alerts when something runs low.",
"pages.features.bookings.title": "Bookings",
"pages.features.bookings.text": "Schedule appointments, convert to tickets with one click.",
"pages.features.team.title": "Team",
"pages.features.team.text": "Roles, shifts, and performance — everyone sees what they need."
```

**Step 3: Remove unused bullet translation keys**

Remove all `pages.features.*.bullet*` keys from both `et` and `en` sections. These are:
- `pages.features.tickets.bullet1` through `bullet6`
- `pages.features.receipts.bullet1` through `bullet6`
- `pages.features.inventory.bullet1` through `bullet6`
- `pages.features.bookings.bullet1` through `bullet4`
- `pages.features.customers.bullet1` through `bullet5`
- `pages.features.team.bullet1` through `bullet4`
- `pages.features.analytics.bullet1` through `bullet4`

Also remove the subnav keys:
- `pages.features.nav.tickets`
- `pages.features.nav.receipts`
- `pages.features.nav.inventory`
- `pages.features.nav.bookings`
- `pages.features.nav.customers`
- `pages.features.nav.team`
- `pages.features.nav.analytics`

**Step 4: Verify translations load**

Open `features.html`, switch between ET and EN — all text should translate without console errors.

---

### Task 4: Add CSS for compact feature grid

**Files:**
- Modify: `styles.css` (after the feature-media img block, around line 968)

**Step 1: Add feature-grid and feature-card styles**

Add after the `.feature-media img` rule (line 968):

```css
/* ============================================
   Feature Grid (compact cards)
   ============================================ */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

.feature-card {
  background: var(--surface);
  border-radius: var(--radius-md);
  padding: 40px 32px;
  text-align: center;
}

.feature-card-icon {
  width: 48px;
  height: 48px;
  margin-bottom: 20px;
}

.feature-card h4 {
  font-size: 20px;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 12px;
}

.feature-card p {
  font-size: 15px;
  color: var(--text-muted);
  line-height: 1.6;
}
```

**Step 2: Add responsive rules for the grid**

In the `@media (max-width: 768px)` block (around line 1712), add:

```css
.feature-grid {
  grid-template-columns: 1fr;
  gap: 20px;
}
```

**Step 3: Verify grid layout**

Open `features.html` — the 3 compact cards should display in a row on desktop, stacking on mobile.

---

### Task 5: Remove unused CSS

**Files:**
- Modify: `styles.css`

**Step 1: Remove feature bullet styles**

Delete lines 935-961 (`.feature-bullets`, `.feature-bullet`, `.feature-bullet::before`):

```css
.feature-bullets {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.feature-bullet {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 15px;
  color: var(--text);
  line-height: 1.5;
}

.feature-bullet::before {
  content: '';
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-top: 2px;
  background: var(--accent);
  border-radius: 50%;
  background-image: url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 6L5 9L10 3' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center;
}
```

**Step 2: Remove sticky subnav styles**

Delete lines 1337-1376 (`.features-subnav` through `.features-subnav a.is-active`):

```css
.features-subnav { ... }
.features-subnav::-webkit-scrollbar { display: none; }
.features-subnav-inner { ... }
.features-subnav a { ... }
.features-subnav a:hover { ... }
.features-subnav a.is-active { ... }
```

**Step 3: Remove subnav responsive rules**

In `@media (max-width: 768px)`, remove lines 1793-1797:

```css
.features-subnav-inner {
  justify-content: flex-start;
  padding: 12px 16px;
  gap: 8px;
}
```

In `@media (max-width: 480px)`, remove lines 1820-1823:

```css
.features-subnav a {
  font-size: 13px;
  padding: 6px 14px;
}
```

**Step 4: Remove scroll-padding-top for features page**

Delete `body[data-page="features"] { scroll-padding-top: 140px; }` (lines 57-59).

**Step 5: Verify no broken styles**

Open `features.html` — no visual regressions, clean layout.

---

### Task 6: Visual polish with /frontend-design skill

**Files:**
- Modify: `features.html`, `styles.css`

**Step 1: Use /frontend-design skill**

Invoke `/frontend-design` to review and polish:
- Feature card hover states and transitions
- Spacing and whitespace between spotlight sections
- Typography hierarchy (headline sizes, paragraph sizes)
- The compact grid card design (shadows, borders, hover effects)
- Overall visual rhythm and breathing room

**Step 2: Verify responsive behavior**

Test at 1440px, 1024px, 768px, and 480px widths. Cards should stack cleanly, spotlight sections should maintain visual hierarchy.

---

### Task 7: Final verification and commit

**Step 1: Cross-check all pages**

Open `index.html`, `pricing.html`, `about.html`, `demo.html` — ensure no regressions from CSS changes (feature-bullet and subnav styles were only used on features page).

**Step 2: Verify translations**

Switch between ET and EN on features page. All text should translate without console errors.

**Step 3: Commit**

```bash
git add features.html styles.css assets/translations.json
git commit -m "feat: redesign features page — 4 spotlights + compact grid, remove subnav and bullet lists"
```
