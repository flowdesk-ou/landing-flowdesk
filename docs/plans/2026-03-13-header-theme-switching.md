# Header Theme Switching Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers-extended-cc:executing-plans to implement this plan task-by-task.

**Goal:** Make the fixed header dynamically switch between light and dark styles based on which section it overlaps, replacing the scroll-position-based toggle.

**Architecture:** An IntersectionObserver watches all sections marked with `data-header-theme`. The observer's rootMargin is configured to only detect intersections within the header's 72px zone at the top of the viewport. When a section enters this zone, JS applies `.header-on-dark` or `.header-on-light` to the header element.

**Tech Stack:** Vanilla JS (IntersectionObserver API), CSS transitions

---

### Task 1: Add `data-header-theme` attributes to all HTML pages

Add `data-header-theme="dark"` or `data-header-theme="light"` to every `<section>` and `<footer>` across all pages based on their background color.

**Files:**
- Modify: `index.html`
- Modify: `features.html`
- Modify: `pricing.html`
- Modify: `about.html`
- Modify: `demo.html`

**Step 1: Add attributes to index.html sections**

```html
<!-- line 71 - Hero: dark background -->
<section class="hero" data-header-theme="dark">

<!-- line 105 - Feature Highlights: light gradient -->
<section class="section section--features-gradient reveal" data-header-theme="light">

<!-- line 141 - Founder Proof Strip: dark -->
<section class="section section--proof-dark reveal" data-header-theme="dark">

<!-- line 150 - Pricing Teaser: white background -->
<section class="section reveal" data-header-theme="light">

<!-- line 172 - FAQ: light surface -->
<section class="section section--surface reveal" data-header-theme="light">

<!-- line 218 - CTA Band: light -->
<section class="cta-band" data-header-theme="light">

<!-- line 230 - Footer: dark -->
<footer class="site-footer" data-header-theme="dark">
```

**Step 2: Add attributes to features.html sections**

```html
<!-- line 74 - page-hero: light -->
<section class="page-hero" data-header-theme="light">

<!-- line 95 - tickets: white -->
<section id="tickets" class="section reveal" data-header-theme="light">

<!-- line 118 - receipts: surface (light) -->
<section id="receipts" class="section section--surface reveal" data-header-theme="light">

<!-- line 141 - inventory: white -->
<section id="inventory" class="section reveal" data-header-theme="light">

<!-- line 164 - bookings: surface (light) -->
<section id="bookings" class="section section--surface reveal" data-header-theme="light">

<!-- line 185 - customers: white -->
<section id="customers" class="section reveal" data-header-theme="light">

<!-- line 207 - team: surface (light) -->
<section id="team" class="section section--surface reveal" data-header-theme="light">

<!-- line 228 - analytics: white -->
<section id="analytics" class="section reveal" data-header-theme="light">

<!-- line 249 - CTA band: light -->
<section class="cta-band reveal" data-header-theme="light">

<!-- line 258 - Footer: dark -->
<footer class="site-footer" data-header-theme="dark">
```

**Step 3: Add attributes to pricing.html sections**

```html
<!-- line 74 - page-hero: light -->
<section class="page-hero" data-header-theme="light">

<!-- line 82 - pricing cards: white -->
<section class="section reveal" data-header-theme="light">

<!-- line 120 - surface section: light -->
<section class="section section--surface reveal" data-header-theme="light">

<!-- line 129 - white section -->
<section class="section reveal" data-header-theme="light">

<!-- line 150 - FAQ: light -->
<section class="section faq-section reveal" data-header-theme="light">

<!-- line 287 - CTA band: light -->
<section class="cta-band reveal" data-header-theme="light">

<!-- line 295 - Footer: dark -->
<footer class="site-footer" data-header-theme="dark">
```

**Step 4: Add attributes to about.html sections**

```html
<!-- line 74 - page-hero: light -->
<section class="page-hero reveal" data-header-theme="light">

<!-- line 81 - story: light -->
<section class="story-section reveal" data-header-theme="light">

<!-- line 91 - about proof: surface (light) -->
<section class="section section--surface about-proof reveal" data-header-theme="light">

<!-- line 100 - mission: light -->
<section class="mission-section reveal" data-header-theme="light">

<!-- line 108 - CTA band: light -->
<section class="cta-band reveal" data-header-theme="light">

<!-- line 116 - Footer: dark -->
<footer class="site-footer" data-header-theme="dark">
```

**Step 5: Add attributes to demo.html sections**

```html
<!-- line 75 - page-hero: light -->
<section class="page-hero" data-header-theme="light">

<!-- line 83 - form section: white -->
<section class="section reveal" data-header-theme="light">

<!-- line 115 - surface section: light -->
<section class="section section--surface reveal" data-header-theme="light">

<!-- line 125 - CTA band: light -->
<section class="section cta-band reveal" data-header-theme="light">

<!-- line 134 - Footer: dark -->
<footer class="site-footer" data-header-theme="dark">
```

**Step 6: Commit**

```bash
git add index.html features.html pricing.html about.html demo.html
git commit -m "feat: add data-header-theme attributes to all page sections"
```

---

### Task 2: Replace `.header-scrolled` CSS with `.header-on-light` and `.header-on-dark` classes

Replace the scroll-position-based `.header-scrolled` styles with section-aware theme classes. Both classes need 0.3s transitions for smooth crossfade.

**Files:**
- Modify: `styles.css:293-345` (header section)
- Modify: `styles.css:585-591` (lang-button scrolled styles)

**Step 1: Replace header-scrolled block with header-on-light and header-on-dark styles**

Remove the `.header-scrolled` rules (lines 306-344) and replace with:

```css
/* ---- Header on DARK section (white text) ---- */
.site-header.header-on-dark .main-nav a {
  color: rgba(255, 255, 255, 0.8);
}
.site-header.header-on-dark .main-nav a:hover {
  color: var(--white);
  background: rgba(255, 255, 255, 0.1);
}
.site-header.header-on-dark .main-nav a.is-active {
  color: var(--white);
  background: rgba(255, 255, 255, 0.12);
}
.site-header.header-on-dark .logo-mark {
  filter: none;
}
.site-header.header-on-dark .header-cta {
  background: var(--white);
  color: var(--ink);
  border-color: rgba(255, 255, 255, 0.9);
}
.site-header.header-on-dark .header-cta::after {
  background: var(--ink);
  color: var(--white);
}
.site-header.header-on-dark .header-cta:hover {
  color: var(--ink);
}
.site-header.header-on-dark .lang-button {
  color: var(--white);
  border-color: rgba(255, 255, 255, 0.3);
}
.site-header.header-on-dark .lang-button:hover {
  border-color: rgba(255, 255, 255, 0.5);
}
.site-header.header-on-dark .hamburger,
.site-header.header-on-dark .hamburger::before,
.site-header.header-on-dark .hamburger::after {
  background: var(--white);
}
.site-header.header-on-dark .nav-toggle[aria-expanded="true"] .hamburger {
  background: transparent;
}

/* ---- Header on LIGHT section (dark text) ---- */
.site-header.header-on-light .main-nav a {
  color: rgba(15, 22, 41, 0.8);
}
.site-header.header-on-light .main-nav a:hover {
  color: var(--ink);
  background: rgba(15, 22, 41, 0.08);
}
.site-header.header-on-light .main-nav a.is-active {
  color: var(--ink);
  background: rgba(15, 22, 41, 0.1);
}
.site-header.header-on-light .logo-mark {
  filter: brightness(0) saturate(100%);
}
.site-header.header-on-light .header-cta {
  background: var(--ink);
  color: var(--white);
  border-color: var(--ink);
}
.site-header.header-on-light .header-cta::after {
  background: var(--white);
  color: var(--ink);
}
.site-header.header-on-light .header-cta:hover {
  color: var(--white);
}
.site-header.header-on-light .lang-button {
  color: var(--ink);
  border-color: var(--border);
}
.site-header.header-on-light .lang-button:hover {
  border-color: var(--text-light);
}
.site-header.header-on-light .hamburger,
.site-header.header-on-light .hamburger::before,
.site-header.header-on-light .hamburger::after {
  background: var(--ink);
}
.site-header.header-on-light .nav-toggle[aria-expanded="true"] .hamburger {
  background: transparent;
}
```

**Step 2: Add transitions to all header elements that change color**

Ensure the base `.main-nav a` already has `transition: all var(--transition)` (it does at line 384). Add transitions to elements that don't have them yet:

```css
/* Add to .lang-button (line 567) */
.lang-button {
  /* existing styles... */
  transition: color 0.3s ease, border-color 0.3s ease;
}

/* Add to .hamburger (line 462) — already has transition: background 0.3s ease */
/* Add to .hamburger::before, .hamburger::after (line 472) */
.hamburger::before,
.hamburger::after {
  /* existing styles... */
  transition: transform 0.3s ease, background 0.3s ease;
}
```

**Step 3: Remove old header-scrolled lang-button styles**

Remove these rules (lines 585-591):
```css
/* DELETE */
.site-header.header-scrolled .lang-button { ... }
.site-header.header-scrolled .lang-button:hover { ... }
```

**Step 4: Commit**

```bash
git add styles.css
git commit -m "feat: replace header-scrolled CSS with header-on-light/dark theme classes"
```

---

### Task 3: Replace scroll listener with IntersectionObserver in script.js

Remove the `header-scrolled` scroll listener and add an IntersectionObserver that detects which section is behind the header.

**Files:**
- Modify: `script.js:96-102`

**Step 1: Remove old header-scrolled scroll listener**

Delete lines 96-102:
```javascript
// DELETE this block
const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('header-scrolled', window.scrollY > 50);
  }, { passive: true });
}
```

**Step 2: Add IntersectionObserver for header theme switching**

Replace with:

```javascript
// ============================================
// Header Theme Switching (section-aware)
// ============================================
const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  const themedSections = document.querySelectorAll('[data-header-theme]');

  // Observer triggers when sections cross the header zone (top 72px)
  const headerObserver = new IntersectionObserver((entries) => {
    // Find the topmost visible themed section (closest to header)
    let topSection = null;
    let topDistance = Infinity;

    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const rect = entry.target.getBoundingClientRect();
        // Distance from top of viewport — smaller = closer to header
        const distance = Math.abs(rect.top);
        if (distance < topDistance) {
          topDistance = distance;
          topSection = entry.target;
        }
      }
    });

    if (topSection) {
      const theme = topSection.dataset.headerTheme;
      siteHeader.classList.remove('header-on-light', 'header-on-dark');
      siteHeader.classList.add(`header-on-${theme}`);
    }
  }, {
    // Only observe intersections within the header zone at the top
    rootMargin: '0px 0px -95% 0px',
    threshold: 0
  });

  themedSections.forEach((section) => headerObserver.observe(section));
}
```

**Key details:**
- `rootMargin: '0px 0px -95% 0px'` shrinks the observation zone to roughly the top 5% of the viewport (~72px on a typical screen), matching the header height
- When multiple sections intersect, we pick the one closest to the top of the viewport
- The observer replaces the scroll listener entirely — no scroll event needed

**Step 3: Verify in browser**

Open each page and scroll through. Confirm:
- On index.html: header starts white (dark hero) → transitions to dark text on feature highlights → back to white on proof strip → dark text for remaining light sections → white on footer
- On features/pricing/about/demo: header starts with dark text (light page-hero) → white on footer
- Transitions are smooth (0.3s crossfade)

**Step 4: Commit**

```bash
git add script.js
git commit -m "feat: replace scroll-based header toggle with IntersectionObserver theme switching"
```

---

### Task 4: Visual QA and edge case fixes

Test all pages and fix any edge cases.

**Files:**
- Possibly modify: `styles.css`, `script.js`

**Step 1: Test all pages in browser**

Check each page:
- [ ] index.html — scroll through all sections, confirm correct theme at each boundary
- [ ] features.html — light header throughout, dark on footer
- [ ] pricing.html — light header throughout, dark on footer
- [ ] about.html — light header throughout, dark on footer
- [ ] demo.html — light header throughout, dark on footer

**Step 2: Test edge cases**

- [ ] Fast scrolling — theme still switches correctly
- [ ] Page load at middle of page (e.g., anchor link) — correct theme applied
- [ ] Mobile viewport — hamburger lines adapt, transitions smooth
- [ ] Resize viewport — observer still works

**Step 3: Fix any issues found**

Apply fixes as needed.

**Step 4: Final commit**

```bash
git add -A
git commit -m "fix: header theme switching edge cases and visual QA"
```
