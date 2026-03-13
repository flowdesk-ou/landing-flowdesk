# Original Style Port — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers-extended-cc:executing-plans to implement this plan task-by-task.

**Goal:** Port the original flowdesk.ee visual styles (typography, brutalist buttons, glassmorphism cards, radial gradients, rotating hero text) to the new multi-page design while keeping the new color scheme.

**Architecture:** CSS-first changes to `styles.css` design tokens and component styles, plus HTML changes in `index.html` for rotating hero text and `pricing.html` for card layout updates. Small JS addition in `script.js` for rotating text animation. Font weight 900 added to Google Fonts import across all HTML files.

**Tech Stack:** HTML, CSS, vanilla JavaScript

---

### Task 1: Update Google Fonts imports to include weight 900

All HTML files load Poppins with weights `400;500;600;700;800`. The original site uses `font-weight: 900` heavily. Add weight `900` to the font import on every page.

**Files:**
- Modify: `index.html:12`
- Modify: `features.html:12`
- Modify: `pricing.html:12`
- Modify: `about.html` (same line — font import)
- Modify: `demo.html` (same line — font import)

**Step 1: Update font imports**

In every HTML file, change:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
```
to:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
```

Note: Also adding `300` for lighter body text (original uses `font-weight: 300` for descriptions).

**Step 2: Verify** — Open any page in browser, confirm no font loading errors in DevTools Network tab.

**Step 3: Commit**
```bash
git add index.html features.html pricing.html about.html demo.html
git commit -m "feat: add Poppins 300 and 900 weights to font imports"
```

---

### Task 2: Update CSS design tokens

Update the `:root` variables to match original site's visual language.

**Files:**
- Modify: `styles.css:1-31` (`:root` block)

**Step 1: Update design tokens**

Replace the `:root` block in `styles.css` with:

```css
:root {
  /* Colors — NEW scheme (kept) */
  --primary: #4E6AFF;
  --primary-hover: #3B54E0;
  --ink: #0F1629;
  --ink-light: #1a2440;
  --surface: #F5F7FB;
  --accent: #10B981;
  --accent-hover: #0EA472;
  --white: #FFFFFF;
  --text: #33394C;
  --text-muted: #6B7280;
  --text-light: #9CA3AF;
  --border: #E5E7EB;

  /* Gradients — ported from original */
  --gradient-hero: radial-gradient(102.71% 126.37% at 15.53% 3.68%,
    #FFFFFF 0%, #ACBDFB 29.57%, #0F1629 97.12%);

  /* Shadows — ported from original (heavier) */
  --shadow-text: 5px 5px 20px rgba(78,106,255,0.31);
  --shadow-card: 0px 0px 40px 4px rgba(0,0,0,0.2),
    inset 0px 4px 10px rgba(255,255,255,0.3);
  --shadow-btn: 6px 6px 0px;

  /* Layout */
  --header-h: 72px;

  /* Radius — original uses 40px for cards */
  --radius-xs: 6px;
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 20px;
  --radius-xl: 40px;

  /* Compat shadows (for elements that keep subtle shadow) */
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);
  --shadow-md: 0 4px 16px rgba(0,0,0,0.08);
  --shadow-lg: 0 8px 32px rgba(0,0,0,0.1);

  --transition: 0.2s ease;
}
```

Key changes:
- `--surface` from `#F4F6FA` → `#F5F7FB` (original)
- `--gradient-hero` → radial gradient from original (adapted with our `--ink`)
- New `--shadow-text`, `--shadow-card`, `--shadow-btn` tokens
- `--radius-sm` → `10px`, `--radius-xl` → `40px`

**Step 2: Verify** — Open site, confirm no visual breakage from token changes.

**Step 3: Commit**
```bash
git add styles.css
git commit -m "feat: update design tokens — heavier shadows, 40px card radius, radial hero gradient"
```

---

### Task 3: Update typography — headings to weight 900, larger sizes

**Files:**
- Modify: `styles.css:72-128` (heading styles, section-header)

**Step 1: Update heading base styles**

Change the heading base rule:
```css
h1, h2, h3, h4, h5, h6 {
  color: var(--ink);
  line-height: 1.2;
  margin: 0;
  font-weight: 900;
}
```

**Step 2: Update section header h2**

```css
.section-header h2 {
  font-size: clamp(32px, 4.5vw, 40px);
  font-weight: 900;
  margin-bottom: 16px;
}
```

**Step 3: Update feature h3**

```css
.feature-text h3 {
  font-size: clamp(28px, 3.5vw, 40px);
  font-weight: 900;
  margin-bottom: 16px;
}
```

**Step 4: Update hero title**

```css
.hero-title {
  font-size: clamp(40px, 6vw, 60px);
  font-weight: 900;
  color: var(--white);
  line-height: 1.15;
  margin-bottom: 24px;
  letter-spacing: -0.02em;
  text-shadow: var(--shadow-text);
}
```

**Step 5: Update page-hero h1** (sub-pages)

```css
.page-hero h1 {
  font-size: clamp(36px, 5.5vw, 56px);
  font-weight: 900;
  color: var(--ink);
  margin-bottom: 16px;
  letter-spacing: -0.02em;
}
```

**Step 6: Update description text to lighter weight**

```css
.hero-subtitle {
  font-size: clamp(16px, 2vw, 18px);
  color: rgba(255,255,255,0.8);
  line-height: 1.5;
  margin-bottom: 32px;
  font-weight: 300;
  max-width: 654px;
  margin-left: auto;
  margin-right: auto;
}
```

```css
.feature-text > p {
  font-size: 16px;
  color: var(--text-muted);
  line-height: 1.7;
  margin-bottom: 24px;
  font-weight: 300;
}
```

**Step 7: Update FAQ question text weight**

```css
.faq-question {
  /* ... existing properties ... */
  font-weight: 900;
}
```

**Step 8: Verify** — Check index.html, features.html, pricing.html. Headings should be bolder and larger.

**Step 9: Commit**
```bash
git add styles.css
git commit -m "feat: port original typography — weight 900 headings, lighter descriptions"
```

---

### Task 4: Update button styles — brutalist offset shadow

Replace the current flat button styles with the original's distinctive offset box-shadow.

**Files:**
- Modify: `styles.css:132-200` (button section)

**Step 1: Rewrite button styles**

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 14px;
  font-family: inherit;
  text-decoration: none;
  border: 1px solid transparent;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  line-height: 1.5;
  white-space: nowrap;
}

.btn--accent {
  background: rgba(16,185,129,0.1);
  color: var(--accent);
  border-color: var(--accent);
  box-shadow: var(--shadow-btn) var(--accent);
}

.btn--accent:hover {
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0px var(--accent);
}

.btn--accent:active {
  transform: translate(1px, 1px);
  box-shadow: 2px 2px 0px var(--accent);
}

.btn--primary {
  background: rgba(78,106,255,0.1);
  color: var(--primary);
  border-color: var(--primary);
  box-shadow: var(--shadow-btn) var(--primary);
}

.btn--primary:hover {
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0px var(--primary);
}

.btn--primary:active {
  transform: translate(1px, 1px);
  box-shadow: 2px 2px 0px var(--primary);
}

.btn--outline {
  background: rgba(255,255,255,0.1);
  color: var(--white);
  border-color: var(--white);
  box-shadow: var(--shadow-btn) var(--white);
}

.btn--outline:hover {
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0px var(--white);
}

.btn--outline:active {
  transform: translate(1px, 1px);
  box-shadow: 2px 2px 0px var(--white);
}

.btn--ghost {
  background: transparent;
  color: var(--primary);
  border-color: var(--border);
  box-shadow: none;
}

.btn--ghost:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.btn--lg {
  padding: 14px 26px;
  font-size: 15px;
}
```

**Step 2: Update header CTA to match**

```css
.header-cta {
  display: inline-flex;
  align-items: center;
  padding: 10px 22px;
  background: rgba(16,185,129,0.1);
  color: var(--accent);
  border: 1px solid var(--accent);
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 14px;
  text-decoration: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 4px 4px 0px var(--accent);
}

.header-cta:hover {
  transform: translate(-1px, -1px);
  box-shadow: 5px 5px 0px var(--accent);
  color: var(--accent);
}

.header-cta:active {
  transform: translate(1px, 1px);
  box-shadow: 2px 2px 0px var(--accent);
}
```

**Step 3: Verify** — Click buttons on all pages, check hover/active states work.

**Step 4: Commit**
```bash
git add styles.css
git commit -m "feat: port brutalist offset-shadow button style from original"
```

---

### Task 5: Update hero section — radial gradient + noise overlay

**Files:**
- Modify: `styles.css:457-519` (hero section)

**Step 1: Rewrite hero styles**

```css
.hero {
  min-height: 100vh;
  padding: calc(var(--header-h) + 60px) 20px 0;
  background: var(--gradient-hero);
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  overflow: visible;
}

/* Noise texture overlay */
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url('./assets/noise.svg');
  background-size: 600px 500px;
  opacity: 0.3;
  mix-blend-mode: hard-light;
  z-index: 0;
  pointer-events: none;
}

/* Remove the old white gradient fade at bottom */
.hero::after {
  display: none;
}
```

**Step 2: Update hero-content for centered flex layout**

```css
.hero-content {
  text-align: center;
  max-width: 720px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}
```

**Step 3: Verify** — Open index.html, hero should have radial gradient with noise texture, no white fade at bottom.

**Step 4: Commit**
```bash
git add styles.css
git commit -m "feat: port hero radial gradient and noise texture from original"
```

---

### Task 6: Add rotating text markup to hero HTML

**Files:**
- Modify: `index.html:74-75` (hero title area)

**Step 1: Update hero title HTML**

Replace the current hero title:
```html
<h1 class="hero-title" data-i18n="hero.title">Lihtne ja mugav teenusehaldus</h1>
```

With the rotating text version:
```html
<h1 class="hero-title">
  <span data-i18n="hero.title">Lihtne ja mugav teenusehaldus</span>
  <span class="rotating-text" aria-live="polite">
    <span class="word" data-i18n="hero.rotate1">ladu ja müük</span>
    <span class="word" data-i18n="hero.rotate2">ärianalüütika ja CRM</span>
    <span class="word" data-i18n="hero.rotate3">broneeringud ja töölehed</span>
  </span>
</h1>
```

**Step 2: Add translation keys**

In `assets/translations.json`, add under both `et` and `en`:

For `et`:
```json
"hero.rotate1": "ladu ja müük",
"hero.rotate2": "ärianalüütika ja CRM",
"hero.rotate3": "broneeringud ja töölehed"
```

For `en`:
```json
"hero.rotate1": "inventory & sales",
"hero.rotate2": "analytics & CRM",
"hero.rotate3": "bookings & worksheets"
```

**Step 3: Add rotating text CSS**

Add to `styles.css` after the hero title styles:

```css
/* Rotating hero text */
.rotating-text {
  display: block;
  position: relative;
  height: 1.6em;
  width: 100%;
  overflow: visible;
  margin-top: 4px;
}

.rotating-text .word {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%) translateY(20px);
  text-align: center;
  white-space: nowrap;
  line-height: 1.6;
  color: var(--white);
  text-shadow:
    0 2px 4px rgba(15,22,41,0.3),
    0 4px 8px rgba(15,22,41,0.2),
    0 0 40px rgba(78,106,255,0.5),
    0 0 80px rgba(78,106,255,0.3),
    5px 5px 15px rgba(78,106,255,0.4);
  opacity: 0;
  animation: fadeWord 9s ease-in-out infinite;
}

.rotating-text .word:nth-child(1) { animation-delay: 0s; }
.rotating-text .word:nth-child(2) { animation-delay: 3s; }
.rotating-text .word:nth-child(3) { animation-delay: 6s; }

@keyframes fadeWord {
  0%   { opacity: 0; transform: translateX(-50%) translateY(20px); }
  5%   { opacity: 1; transform: translateX(-50%) translateY(0); }
  28%  { opacity: 1; transform: translateX(-50%) translateY(0); }
  33%  { opacity: 0; transform: translateX(-50%) translateY(-20px); }
  34%  { opacity: 0; transform: translateX(-50%); }
  100% { opacity: 0; transform: translateX(-50%); }
}
```

**Step 4: Verify** — Open index.html, hero should show static title + rotating words cycling below.

**Step 5: Commit**
```bash
git add index.html styles.css assets/translations.json
git commit -m "feat: add rotating hero text animation from original site"
```

---

### Task 7: Update card and glassmorphism styles

Apply the original's signature glassmorphism to cards, feature sections, and pricing.

**Files:**
- Modify: `styles.css` — feature-media, pricing-teaser-card, pricing-card styles

**Step 1: Update pricing teaser card (homepage)**

```css
.pricing-teaser-card {
  background: linear-gradient(180deg, rgba(255,255,255,0.25) -13%, rgba(255,255,255,0.89) 83%);
  border: 1px solid var(--white);
  border-radius: var(--radius-xl);
  padding: 48px 40px;
  text-align: center;
  box-shadow: var(--shadow-card);
}
```

**Step 2: Update pricing cards (pricing page)**

```css
.pricing-card {
  border-radius: var(--radius-xl);
  padding: 40px;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pricing-card--standard {
  background: linear-gradient(180deg, rgba(255,255,255,0.7) -2.66%, #FFFFFF 56.28%);
  border: 1px solid var(--white);
  box-shadow: var(--shadow-card);
}

.pricing-card--enterprise {
  background: var(--ink);
  color: var(--white);
  box-shadow: 0px 0px 40px 4px rgba(0,0,0,0.2),
    inset 0px 4px 10px rgba(255,255,255,0.1);
}
```

**Step 3: Update pricing card typography**

```css
.pricing-card h3 {
  font-size: 34px;
  font-weight: 900;
  color: var(--primary);
  margin-bottom: 0;
}

.pricing-card--enterprise h3 {
  color: var(--white);
}

.pricing-card .price,
.pricing-card .pricing-card-price {
  font-size: 44px;
  font-weight: 900;
  line-height: 1.5;
  color: var(--primary);
}

.pricing-card--enterprise .price,
.pricing-card--enterprise .pricing-card-price {
  color: var(--primary);
}

.pricing-card .period,
.pricing-card .pricing-card-period {
  font-size: 14px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 24px;
}

.pricing-card--enterprise .period,
.pricing-card--enterprise .pricing-card-period {
  color: rgba(255,255,255,0.6);
}

.pricing-card .features-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 24px;
  list-style: disc;
  padding-left: 20px;
}

.pricing-card .features-list li {
  font-size: 14px;
  font-weight: 300;
  line-height: 1.5;
  display: list-item;
}

.pricing-card .features-list li::before {
  display: none;
}

.pricing-card--enterprise .features-list li {
  color: var(--white);
  font-weight: 400;
}
```

**Step 4: Verify** — Check pricing.html and homepage pricing teaser. Cards should have glassmorphism look with heavy shadows.

**Step 5: Commit**
```bash
git add styles.css
git commit -m "feat: port glassmorphism cards and pricing styles from original"
```

---

### Task 8: Update FAQ to card-style items

Convert FAQ from line-separator accordion to individual glassmorphism cards.

**Files:**
- Modify: `styles.css:682-743` (FAQ section)

**Step 1: Rewrite FAQ styles**

```css
.faq-grid, .faq-accordion {
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.faq-item {
  background: linear-gradient(180deg, rgba(255,255,255,0.25) -13%, rgba(255,255,255,0.89) 83%);
  border: 1px solid var(--white);
  box-shadow: var(--shadow-card);
  border-radius: var(--radius-xl);
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.faq-item:first-child {
  border-top: none;
}

.faq-item:hover {
  transform: translateY(-2px);
}

.faq-item.active {
  box-shadow: 0px 0px 40px 4px rgba(0,0,0,0.25),
    inset 0px 4px 10px rgba(255,255,255,0.3);
}

.faq-question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 24px 32px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  font-size: 16px;
  font-weight: 900;
  color: var(--ink);
  text-align: left;
  gap: 24px;
  transition: all 0.3s ease;
}

.faq-question:hover {
  background: rgba(78,106,255,0.03);
  color: var(--ink);
}

.faq-question-text { flex: 1; }

.faq-icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  color: var(--ink);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.faq-item.active .faq-icon {
  transform: rotate(180deg);
  color: var(--primary);
}

.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.faq-answer-content {
  padding: 0 32px 32px;
  border-top: 1px solid rgba(15,22,41,0.1);
  opacity: 0;
  transform: translateY(-10px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.faq-item.active .faq-answer-content {
  opacity: 1;
  transform: translateY(0);
}

.faq-answer-content p {
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.5;
  font-weight: 300;
  padding-top: 16px;
}
```

**Step 2: Add FAQ section background styles for pricing page**

```css
.faq-section {
  background: var(--white);
  padding: 80px 0;
}

.faq-header {
  text-align: center;
  margin-bottom: 48px;
}

.faq-header h2 {
  font-size: clamp(32px, 4.5vw, 40px);
  font-weight: 900;
  color: var(--ink);
}
```

**Step 3: Verify** — Check FAQ on index.html and pricing.html. Items should be individual cards with glassmorphism, hover lift, and smooth expand.

**Step 4: Commit**
```bash
git add styles.css
git commit -m "feat: convert FAQ to glassmorphism card-style items"
```

---

### Task 9: Update section backgrounds

Add radial gradient backgrounds to key sections matching the original's visual richness.

**Files:**
- Modify: `styles.css` — section styles

**Step 1: Update section--surface with subtle gradient**

```css
.section--surface {
  background: radial-gradient(55.48% 55.48% at 125.46% 79.3%,
    rgba(78,106,255,0.08) 0%, var(--surface) 100%);
}
```

**Step 2: Update CTA band with decorative elements**

```css
.cta-band {
  background: linear-gradient(180deg, rgba(78,106,255,0.08), rgba(78,106,255,0.04));
  padding: 80px 0;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.cta-band::before {
  content: "";
  position: absolute;
  width: 1307px;
  height: 1095px;
  background: var(--white);
  opacity: 0.6;
  border: 2px solid rgba(255,255,255,0.02);
  box-shadow: 0px 0px 100px 40px rgba(0,0,0,0.1);
  border-radius: 100px;
  top: -30%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 0;
  pointer-events: none;
}

.cta-band h2 {
  font-size: clamp(24px, 3.5vw, 36px);
  font-weight: 900;
  color: var(--ink);
  margin-bottom: 12px;
  position: relative;
  z-index: 1;
}

.cta-band p {
  font-size: 17px;
  color: var(--text-muted);
  margin-bottom: 32px;
  max-width: 480px;
  margin-left: auto;
  margin-right: auto;
  font-weight: 300;
  position: relative;
  z-index: 1;
}

.cta-band .btn {
  position: relative;
  z-index: 1;
}
```

**Step 3: Update CTA form styling**

```css
.cta-form {
  display: flex;
  gap: 12px;
  max-width: 440px;
  margin: 32px auto 0;
  justify-content: center;
  position: relative;
  z-index: 1;
}

.cta-form input[type="email"] {
  flex: 1;
  padding: 12px 18px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--white);
  color: var(--text);
  font-family: inherit;
  font-size: 14px;
  outline: none;
  transition: border-color var(--transition);
}

.cta-form input[type="email"]::placeholder { color: var(--text-light); }
.cta-form input[type="email"]:focus { border-color: var(--primary); }
```

**Step 4: Update page-hero for sub-pages**

```css
.page-hero {
  background: var(--surface);
  padding: calc(var(--header-h) + 64px) 0 64px;
  text-align: center;
}
```

**Step 5: Verify** — Check all pages. Sections should have subtle gradient tints, CTA band should have decorative circle, not dark ink background.

**Step 6: Commit**
```bash
git add styles.css
git commit -m "feat: port radial gradient section backgrounds and CTA decorative elements"
```

---

### Task 10: Update responsive styles

Adjust responsive breakpoints for new sizes and the rotating text.

**Files:**
- Modify: `styles.css` — responsive media queries at bottom

**Step 1: Update 768px breakpoint**

Add/update these rules in the `@media (max-width: 768px)` block:

```css
/* Hero responsive */
.hero { min-height: auto; padding: calc(var(--header-h) + 48px) 20px 32px; }

/* Rotating text responsive */
.hero-title { font-size: clamp(32px, 8vw, 48px); }
.rotating-text { height: 1.4em; }
.rotating-text .word { font-size: clamp(28px, 7vw, 40px); }

/* FAQ responsive */
.faq-question { padding: 20px 24px; font-size: 15px; }
.faq-answer-content { padding: 0 24px 24px; }

/* Pricing card responsive */
.pricing-card { padding: 32px 24px; }
.pricing-card h3 { font-size: 28px; }

/* CTA responsive */
.cta-form { flex-direction: column; }
```

**Step 2: Update 480px breakpoint**

```css
@media (max-width: 480px) {
  .rotating-text .word { font-size: clamp(22px, 6vw, 32px); }
}
```

**Step 3: Verify** — Resize browser through breakpoints. Rotating text, FAQ cards, pricing should scale gracefully.

**Step 4: Commit**
```bash
git add styles.css
git commit -m "feat: update responsive styles for new card sizes and rotating text"
```

---

### Task 11: Visual QA across all pages

Final visual verification pass.

**Files:** None (read-only verification)

**Step 1: Check index.html**
- Hero: radial gradient + noise + rotating text
- Feature rows: weight 900 titles, weight 300 descriptions
- Proof strip: unchanged
- Pricing teaser: glassmorphism card
- FAQ: card-style items
- CTA: gradient bg with decorative element
- Footer: unchanged

**Step 2: Check features.html**
- Page hero: large 900-weight title
- Feature rows: bold titles, light descriptions
- CTA band: new gradient style

**Step 3: Check pricing.html**
- Pricing cards: glassmorphism light + dark enterprise
- Blue price numbers
- FAQ cards
- Value section and includes grid

**Step 4: Check about.html and demo.html**
- Page hero styles
- Typography weights
- CTA bands

**Step 5: Check mobile (≤768px)**
- Hero scales properly
- Rotating text readable
- Cards have correct radius
- FAQ items stack properly

**Step 6: Final commit if any fixes needed**
```bash
git add -A
git commit -m "fix: visual QA polish for original style port"
```
