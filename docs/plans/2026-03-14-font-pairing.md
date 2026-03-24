# Font Pairing (Poppins + Inter) Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers-extended-cc:executing-plans to implement this plan task-by-task.

**Goal:** Replace single-font Poppins setup with a Poppins (display headings) + Inter (body/UI) pairing across all pages.

**Architecture:** Add Inter from Google Fonts, trim Poppins to display weights only (700-900), update CSS with font-family assignments per element role. Poppins stays on h1-h3 and large display numbers; Inter takes over body, nav, buttons, inputs, h4-h6, and small text.

**Tech Stack:** Google Fonts CDN, vanilla CSS

---

### Task 0: Update Google Fonts imports in all HTML files

**Files:**
- Modify: `index.html:10-12`
- Modify: `features.html:10-12`
- Modify: `pricing.html:10-12`
- Modify: `about.html:10-12`
- Modify: `demo.html:10-13`

**Step 1: Update each HTML file's Google Fonts link**

Replace the existing Poppins-only import with both fonts. In each file, change:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
```

To:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@700;800;900&display=swap" rel="stylesheet" />
```

Note: demo.html has slightly different formatting (multi-line) — same change, just match the new URL.

**Step 2: Verify in browser**

Open any page, check DevTools Network tab — both `Inter` and `Poppins` font files should load.

**Step 3: Commit**

```bash
git add index.html features.html pricing.html about.html demo.html
git commit -m "feat: add Inter font and trim Poppins to display weights"
```

---

### Task 1: Update CSS — body font-family to Inter

**Files:**
- Modify: `styles.css:68`

**Step 1: Change body font-family**

At line 68, change:

```css
font-family: 'Poppins', system-ui, -apple-system, sans-serif;
```

To:

```css
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

**Step 2: Verify in browser**

Body text, nav, buttons should now render in Inter. Headings will also show Inter temporarily (fixed in next task).

**Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: switch body font-family from Poppins to Inter"
```

---

### Task 2: Update CSS — heading font assignments

**Files:**
- Modify: `styles.css:86-91`

**Step 1: Split heading font-family between h1-h3 (Poppins) and h4-h6 (Inter)**

Replace the existing heading rule at lines 86-91:

```css
h1, h2, h3, h4, h5, h6 {
  color: var(--ink);
  line-height: 1.2;
  margin: 0;
  font-weight: 900;
}
```

With:

```css
h1, h2, h3, h4, h5, h6 {
  color: var(--ink);
  line-height: 1.2;
  margin: 0;
}

/* Display headings — Poppins for geometric personality */
h1, h2, h3 {
  font-family: 'Poppins', system-ui, sans-serif;
  font-weight: 900;
}

/* Smaller headings — Inter blends into body rhythm */
h4, h5, h6 {
  font-family: 'Inter', system-ui, sans-serif;
  font-weight: 700;
}
```

**Step 2: Verify in browser**

- h1-h3 should render in Poppins (bold, geometric)
- h4-h6 should render in Inter (cleaner, tighter)
- Check homepage hero title, section headers, FAQ headings

**Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: assign Poppins to h1-h3, Inter to h4-h6"
```

---

### Task 3: Update CSS — display elements keep Poppins

**Files:**
- Modify: `styles.css` — `.proof-stat` (~line 978), `.pricing-teaser-price` (~line 1025)

**Step 1: Add explicit Poppins font-family to large display elements**

These elements use large display sizes where Poppins' character should stay. Add `font-family: 'Poppins', system-ui, sans-serif;` to each:

For `.proof-stat` (around line 978-984):

```css
.proof-stat {
  font-family: 'Poppins', system-ui, sans-serif;
  font-size: clamp(40px, 6vw, 64px);
  font-weight: 800;
  color: var(--white);
  margin-bottom: 16px;
  letter-spacing: -0.02em;
}
```

For `.pricing-teaser-price` (around line 1025-1031):

```css
.pricing-teaser-price {
  font-family: 'Poppins', system-ui, sans-serif;
  font-size: 56px;
  font-weight: 800;
  color: var(--ink);
  line-height: 1;
  margin-bottom: 4px;
}
```

**Step 2: Check pricing page too**

Look for any pricing-specific classes on the pricing.html page that also display large prices — apply Poppins there as well if needed.

**Step 3: Verify in browser**

- Proof strip numbers (€50k → €100k) should be Poppins
- Pricing card price (€75) should be Poppins
- Surrounding text should be Inter

**Step 4: Commit**

```bash
git add styles.css
git commit -m "feat: keep Poppins on proof stats and pricing display numbers"
```

---

### Task 4: Update CSS — FAQ question weight adjustment

**Files:**
- Modify: `styles.css` — `.faq-question` (~line 1100-1116)

**Step 1: Adjust FAQ question styling**

FAQ questions are currently `font-weight: 900` with `font-family: inherit`. Since they are button elements (not headings), they'll now inherit Inter from body. The weight 900 doesn't exist in our trimmed Inter import (max 700). Change to 700:

```css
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
  font-weight: 700;
  color: var(--ink);
  text-align: left;
  gap: 24px;
  transition: all 0.3s ease;
}
```

**Step 2: Verify in browser**

FAQ questions should look bold but not faux-bold (no browser-synthesized weight).

**Step 3: Commit**

```bash
git add styles.css
git commit -m "fix: adjust FAQ question weight to match Inter available weights"
```

---

### Task 5: Audit remaining font-weight values for Inter compatibility

**Files:**
- Modify: `styles.css` — multiple locations

**Step 1: Find and fix any font-weight: 300 declarations**

Inter is loaded with weights 400-700. Any `font-weight: 300` on body text elements needs to become `400`. Search for `font-weight: 300` in styles.css.

Known locations:
- Line ~782: hero subtitle or similar — change `300` → `400`
- Line ~921: feature description — change `300` → `400`
- Line ~1161: FAQ answer content — change `300` → `400`
- Line ~1225: about page text — change `300` → `400`
- Line ~1478: footer or similar — change `300` → `400`

**Step 2: Find and fix any font-weight: 900 on non-heading elements**

Any non-heading element inheriting Inter with `font-weight: 900` should be changed to `700` (Inter's max loaded weight). Scan for these — headings (h1-h3) are fine since they have explicit Poppins.

Known locations that may need adjustment:
- Line ~1111: `.faq-question` (already fixed in Task 4)
- Line ~1379, 1432, 1444: check if these are heading selectors or other elements

**Step 3: Verify in browser**

- No faux-bold text (browser shouldn't synthesize weights)
- Light text should still look lighter than regular body text at weight 400
- Check all pages: index, features, pricing, about, demo

**Step 4: Commit**

```bash
git add styles.css
git commit -m "fix: align font-weight values with available Inter weights"
```

---

### Task 6: Visual QA across all pages

**Files:**
- No modifications expected (fix any issues found)

**Step 1: Check each page in browser**

Open each page and verify:

| Page | Check |
|------|-------|
| index.html | Hero title (Poppins), hero subtitle (Inter), nav (Inter), buttons (Inter), feature headings (Poppins), proof stats (Poppins), pricing price (Poppins), FAQ (Inter), footer (Inter) |
| features.html | Page title (Poppins), feature cards (Inter body, Poppins h2/h3), nav (Inter) |
| pricing.html | Pricing display numbers (Poppins), plan descriptions (Inter), feature lists (Inter) |
| about.html | Page title (Poppins), body text (Inter), team sections (Inter) |
| demo.html | Form labels (Inter), inputs (Inter), heading (Poppins) |

**Step 2: Check responsive (mobile)**

Resize to mobile widths — ensure fonts still render cleanly at smaller sizes.

**Step 3: Fix any issues found**

If any element looks wrong, add explicit `font-family` override as needed.

**Step 4: Final commit if fixes were needed**

```bash
git add styles.css
git commit -m "fix: visual QA fixes for font pairing"
```
