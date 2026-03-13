# Hero Redesign Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers-extended-cc:executing-plans to implement this plan task-by-task.

**Goal:** Replace the static hero gradient with an animated mesh gradient background, add dual CTAs with social proof, and add an entrance animation — pure CSS, keeping existing colors and typography.

**Architecture:** CSS changes to hero section in `styles.css`, HTML additions in `index.html` for mesh container + CTA + trust line, translation keys in `translations.json`.

**Tech Stack:** HTML, CSS (keyframes animations, filter blur), i18n JSON

---

### Task 1: Add animated mesh gradient background CSS

Replace the static `--gradient-hero` with animated mesh blob styles.

**Files:**
- Modify: `styles.css:21-23` (remove `--gradient-hero` variable)
- Modify: `styles.css:498-507` (update `.hero` background)
- Modify: `styles.css:509-520` (update noise overlay z-index)
- Add new CSS after line 520 (mesh blob styles + keyframes)

**Step 1: Remove the `--gradient-hero` variable**

In `styles.css`, replace:
```css
  /* Gradients — ported from original */
  --gradient-hero: radial-gradient(102.71% 126.37% at 15.53% 3.68%,
    #FFFFFF 0%, #ACBDFB 29.57%, #101833 97.12%);
```
with:
```css
  /* Gradients — hero uses animated mesh now, keeping var for reference */
```

**Step 2: Update `.hero` background**

Replace the `.hero` block (lines 498-507):
```css
.hero {
  min-height: 100vh;
  padding: calc(var(--header-h) + 60px) 20px 0;
  background-color: var(--ink);
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  overflow: hidden;
}
```

Changes: `background: var(--gradient-hero)` → `background-color: var(--ink)`, `overflow: visible` → `overflow: hidden`.

**Step 3: Update noise overlay z-index**

The existing `.hero::before` noise overlay needs `z-index: 1` (up from 0) so it sits above the mesh blobs:
```css
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url('./assets/noise.svg');
  background-size: 600px 500px;
  opacity: 0.3;
  mix-blend-mode: hard-light;
  z-index: 1;
  pointer-events: none;
}
```

**Step 4: Add mesh blob styles after the `hero::after` block (after line 525)**

```css
/* Animated mesh gradient blobs */
.hero-mesh {
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 0;
}

.hero-mesh .blob {
  position: absolute;
  border-radius: 50%;
  will-change: transform;
}

.hero-mesh .blob--1 {
  width: 60vw;
  height: 60vw;
  top: -10%;
  left: -15%;
  background: radial-gradient(circle, rgba(78,106,255,0.6) 0%, transparent 70%);
  filter: blur(100px);
  animation: meshDrift1 20s ease-in-out infinite alternate;
}

.hero-mesh .blob--2 {
  width: 50vw;
  height: 50vw;
  top: 20%;
  right: -10%;
  background: radial-gradient(circle, rgba(172,189,251,0.5) 0%, transparent 70%);
  filter: blur(120px);
  animation: meshDrift2 25s ease-in-out infinite alternate;
}

.hero-mesh .blob--3 {
  width: 35vw;
  height: 35vw;
  bottom: 5%;
  right: 10%;
  background: radial-gradient(circle, rgba(16,185,129,0.4) 0%, transparent 70%);
  filter: blur(100px);
  animation: meshDrift3 18s ease-in-out infinite alternate;
}

.hero-mesh .blob--4 {
  width: 40vw;
  height: 40vw;
  top: -5%;
  left: 30%;
  background: radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 70%);
  filter: blur(80px);
  animation: meshDrift4 22s ease-in-out infinite alternate;
}

@keyframes meshDrift1 {
  0%   { transform: translate(0, 0) scale(1); }
  100% { transform: translate(10vw, 5vh) scale(1.15); }
}

@keyframes meshDrift2 {
  0%   { transform: translate(0, 0) scale(1); }
  100% { transform: translate(-8vw, 8vh) scale(1.1); }
}

@keyframes meshDrift3 {
  0%   { transform: translate(0, 0) scale(1); }
  100% { transform: translate(-5vw, -6vh) scale(1.2); }
}

@keyframes meshDrift4 {
  0%   { transform: translate(0, 0) scale(1); }
  100% { transform: translate(6vw, 4vh) scale(1.05); }
}
```

**Step 5: Verify** — Open index.html in browser. Hero should show ink base with 4 soft colored blobs drifting slowly. Noise grain visible on top.

**Step 6: Commit**
```bash
git add styles.css
git commit -m "feat: add animated mesh gradient background to hero"
```

---

### Task 2: Add mesh blob HTML to index.html

Add the `.hero-mesh` container with 4 blob divs inside the hero section.

**Files:**
- Modify: `index.html:71` (add mesh container inside hero, before `.container`)

**Step 1: Add mesh HTML**

After `<section class="hero">` (line 71) and before `<div class="container">` (line 72), insert:
```html
      <div class="hero-mesh" aria-hidden="true">
        <div class="blob blob--1"></div>
        <div class="blob blob--2"></div>
        <div class="blob blob--3"></div>
        <div class="blob blob--4"></div>
      </div>
```

The `aria-hidden="true"` keeps it out of the accessibility tree since it's purely decorative.

**Step 2: Verify** — Open index.html. The animated blobs should be visible behind the hero content and noise overlay.

**Step 3: Commit**
```bash
git add index.html
git commit -m "feat: add mesh gradient blob elements to hero HTML"
```

---

### Task 3: Add dual CTA and social proof trust line

Add the secondary outline CTA button and the trust line below the hero actions.

**Files:**
- Modify: `index.html:83-85` (add second button + trust line)

**Step 1: Update hero-actions**

Replace the existing hero-actions block (lines 83-85):
```html
          <div class="hero-actions">
            <a href="./demo.html" class="btn btn--accent btn--lg" data-i18n="nav.demo">Broneeri demo</a>
          </div>
```
with:
```html
          <div class="hero-actions">
            <a href="./demo.html" class="btn btn--accent btn--lg" data-i18n="nav.demo">Broneeri demo</a>
            <a href="./features.html" class="btn btn--outline btn--lg" data-i18n="hero.cta2">Vaata funktsioone</a>
          </div>
          <p class="hero-proof" data-i18n="hero.proof">14 päeva tasuta · Kaarti pole vaja · Seadista 5 minutiga</p>
```

**Step 2: Verify** — Two buttons side by side, trust text below in muted white.

**Step 3: Commit**
```bash
git add index.html
git commit -m "feat: add dual CTA buttons and social proof trust line"
```

---

### Task 4: Add hero-proof CSS and entrance animation

Add the `.hero-proof` styles and the `heroFadeIn` animation.

**Files:**
- Modify: `styles.css:527-533` (add animation to `.hero-content`)
- Add new CSS after `.hero-actions` block (~line 603): `.hero-proof` styles
- Add `@keyframes heroFadeIn` after the new `.hero-proof` block

**Step 1: Add entrance animation to `.hero-content`**

Update the `.hero-content` block (lines 527-533) from:
```css
.hero-content {
  text-align: center;
  max-width: 720px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}
```
to:
```css
.hero-content {
  text-align: center;
  max-width: 720px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
  animation: heroFadeIn 0.8s ease-out both;
}
```

**Step 2: Add `.hero-proof` styles after the `.hero-actions` block (after line 603)**

```css
.hero-proof {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  font-weight: 400;
  margin-top: 16px;
  letter-spacing: 0.02em;
  text-align: center;
}
```

**Step 3: Add `@keyframes heroFadeIn` after the `.hero-proof` block**

```css
@keyframes heroFadeIn {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
```

**Step 4: Verify** — Page loads with hero content sliding up and fading in. Trust line visible below CTAs in muted white.

**Step 5: Commit**
```bash
git add styles.css
git commit -m "feat: add hero entrance animation and trust line styles"
```

---

### Task 5: Add translation keys

Add `hero.cta2` and `hero.proof` keys for both Estonian and English.

**Files:**
- Modify: `assets/translations.json` (add keys in both `en` and `et` sections)

**Step 1: Add English keys**

After the `hero.lead` line in the English section, add:
```json
    "hero.cta2": "See features",
    "hero.proof": "14-day free trial · No card required · Set up in 5 minutes",
```

**Step 2: Add Estonian keys**

After the `hero.lead` line in the Estonian section, add:
```json
    "hero.cta2": "Vaata funktsioone",
    "hero.proof": "14 päeva tasuta · Kaarti pole vaja · Seadista 5 minutiga",
```

**Step 3: Verify** — Switch language in browser. Both CTA text and trust line translate correctly.

**Step 4: Commit**
```bash
git add assets/translations.json
git commit -m "feat: add hero CTA and trust line translation keys"
```

---

### Task 6: Visual QA

Final verification pass across the hero section.

**Files:** None (read-only verification)

**Step 1: Check desktop (>1024px)**
- Animated mesh blobs drifting smoothly behind content
- Noise texture visible on top of mesh
- Title weight 900, rotating text cycling
- Dual CTAs side by side (green + white outline)
- Trust line in muted white below CTAs
- Hero content fades in on load
- Screenshot displays correctly below

**Step 2: Check tablet (768px)**
- Mesh blobs scale down, still visible
- CTAs may start wrapping — should look fine with flex-wrap
- Trust line wraps naturally

**Step 3: Check mobile (480px)**
- Blobs are soft and don't create visual noise
- CTAs stack vertically
- Trust line readable
- Rotating text sized appropriately

**Step 4: Check language switch**
- Toggle ET ↔ EN
- Secondary CTA text changes
- Trust line text changes
